Suppose you execute:
db.set("user:1", {
  name: "Jugal",
  age: 22
});


Our database needs to make that record persistent. It cannot rely only on a JavaScript object, because the object disappears when Node.js stops.
We will begin with a simple append-only log: every operation is written to the end of a file.
For example, data.log might contain:
{"op":"set","key":"user:1","value":{"name":"Jugal","age":22}}
{"op":"set","key":"user:2","value":{"name":"Anku","age":20}}
{"op":"set","key":"user:1","value":{"name":"Jugal","age":23}}


Notice that user:1 appears twice. That is intentional: the last valid operation determines its current value. Later, we will add compaction to clean up old entries.
3. Set up the project
Open your terminal on Windows, in the folder where you want to build the project.
mkdir hotstore-db
cd hotstore-db
npm init -y


Create a file named index.js. We will use Node.js built-in modules, so you do not need to install MongoDB, Redis, or another database.
4. Build the first working storage engine
Our first version will support:
- set(key, value) — save a record.
- get(key) — retrieve a record using an in-memory index.
- delete(key) — mark a record as deleted.
- close() — close the file.
- Recovery on startup — reconstruct the index from the log.
Create this complete code in index.js:

const fs = require("node:fs/promises");
const path = require("node:path");

class HotStoreDB {
  constructor(filePath, fileHandle) {
    this.filePath = filePath;
    this.fileHandle = fileHandle;

    // key -> { offset, length, deleted }
    this.index = new Map();
    this.closed = false;
  }

  static async open(filePath = "./data/data.log") {
    await fs.mkdir(path.dirname(filePath), {
      recursive: true,
    });

    const handle = await fs.open(filePath, "a+");

    const db = new HotStoreDB(filePath, handle);

    try {
      await db.recover();
      return db;
    } catch (error) {
      await handle.close();
      throw error;
    }
  }

  async recover() {
    const buffer = await fs.readFile(this.filePath);

    // Discard a potentially incomplete final log entry.
    const lastNewline = buffer.lastIndexOf(0x0a);
    const validLength = lastNewline + 1;

    if (validLength < buffer.length) {
      await this.fileHandle.truncate(validLength);
    }

    const validData = buffer.subarray(0, validLength);
    let offset = 0;

    for (const lineBuffer of validData
      .toString("utf8")
      .split("\n")) {
      if (lineBuffer.length === 0) continue;

      const length = Buffer.byteLength(lineBuffer) + 1;

      try {
        const record = JSON.parse(lineBuffer);

        if (
          typeof record.key !== "string" ||
          !["set", "delete"].includes(record.op)
        ) {
          offset += length;
          continue;
        }

        this.index.set(record.key, {
          offset,
          length: length - 1,
          deleted: record.op === "delete",
        });
      } catch {
        // Skip a malformed complete record.
        // A production engine needs stronger corruption checks.
      }

      offset += length;
    }

    console.log("Recovery complete.");
    console.log("Indexed keys:", this.index.size);
  }

  async appendRecord(record) {
    if (this.closed) {
      throw new Error("Database is closed");
    }

    const line = JSON.stringify(record) + "\n";
    const lineBuffer = Buffer.from(line, "utf8");

    const { size } = await this.fileHandle.stat();

    // Write the log record before updating the index.
    await this.fileHandle.write(
      lineBuffer,
      0,
      lineBuffer.length,
      size
    );

    // Request that the OS flush file data to storage.
    await this.fileHandle.sync();

    return {
      offset: size,
      length: lineBuffer.length - 1,
    };
  }

  async set(key, value) {
    if (typeof key !== "string" || key.length === 0) {
      throw new Error("Key must be a non-empty string");
    }

    const record = {
      op: "set",
      key,
      value,
    };

    const position = await this.appendRecord(record);

    this.index.set(key, {
      ...position,
      deleted: false,
    });

    return true;
  }

  async get(key) {
    if (this.closed) {
      throw new Error("Database is closed");
    }

    const position = this.index.get(key);

    if (!position || position.deleted) {
      return null;
    }

    const buffer = Buffer.alloc(position.length);

    const { bytesRead } = await this.fileHandle.read(
      buffer,
      0,
      buffer.length,
      position.offset
    );

    if (bytesRead !== position.length) {
      throw new Error("Could not read complete record");
    }

    const record = JSON.parse(buffer.toString("utf8"));

    return record.value;
  }

  async delete(key) {
    if (this.closed) {
      throw new Error("Database is closed");
    }

    const existing = this.index.get(key);

    if (!existing || existing.deleted) {
      return false;
    }

    const position = await this.appendRecord({
      op: "delete",
      key,
    });

    this.index.set(key, {
      ...position,
      deleted: true,
    });

    return true;
  }

  async close() {
    if (this.closed) return;

    this.closed = true;
    await this.fileHandle.close();
  }
}

module.exports = { HotStoreDB };



This is an educational storage engine, not yet production-ready. In particular, it does not yet provide multi-process locking, checksums, transactions, or complete protection against every form of disk corruption.
5. Test your database
Create a second file named test.js:

const { HotStoreDB } = require("./index");

async function main() {
  // Open or create the database.
  let db = await HotStoreDB.open();

  // Save data.
  await db.set("user:1", {
    name: "Jugal",
    age: 22,
  });

  await db.set("user:2", {
    name: "Anku",
    age: 20,
  });

  // Read data.
  console.log(await db.get("user:1"));
  // { name: 'Jugal', age: 22 }

  // Update the same key.
  await db.set("user:1", {
    name: "Jugal",
    age: 23,
  });

  console.log(await db.get("user:1"));
  // { name: 'Jugal', age: 23 }

  // Close the database.
  await db.close();

  // Reopen it to test recovery.
  db = await HotStoreDB.open();

  console.log("After restart:");
  console.log(await db.get("user:1"));
  // { name: 'Jugal', age: 23 }

  console.log(await db.get("user:2"));
  // { name: 'Anku', age: 20 }

  await db.delete("user:2");

  console.log(await db.get("user:2"));
  // null

  await db.close();
}

main().catch(console.error);



Run the program:
node test.js


You should see output similar to this:
Recovery complete.
Indexed keys: 0
{ name: 'Jugal', age: 22 }
{ name: 'Jugal', age: 23 }
Recovery complete.
Indexed keys: 2
After restart:
{ name: 'Jugal', age: 23 }
{ name: 'Anku', age: 20 }
null


The first recovery may show a different key count if you have already run the test before. That is expected because the log persists between runs.
6. Understand how the index works
Suppose data.log contains three records:
Illustrative disk layout
Offset 0

user:1 → age 22


Offset 57

user:2 → age 20


Offset 114

user:1 → age 23



The recovered index
Key	Latest offset
user:1	114
user:2	57
Offsets above are illustrative, not the exact byte positions of the example JSON records.

When you call get("user:1"), the engine:
1. Looks up user:1 in its in-memory Map.
2. Finds the latest disk offset.
3. Reads that specific record from the file.
4. Parses the JSON and returns the value.
This avoids scanning the entire file for each read. The index is rebuilt on startup by replaying the log.
One important detail: the index itself currently lives in RAM, so the engine must reconstruct it from the log after a restart. Later, we can persist checkpoints to speed up recovery.
7. What we have built so far
Persistent disk storage
Records are appended to a file and survive normal restarts.


In-memory index
A JavaScript Map locates the latest record offset.


Basic recovery
Startup replays the log to rebuild the index.


LRU memory cache
Next: retain frequently read values in RAM.


Production-grade recovery and concurrency
Later: checksums, locking, transactions, and crash testing.



Your next lesson: Add the Redis-like memory cache
In Lesson 2, we'll modify get() so the engine follows this flow: