How redis replication
Redis replication is one of the most important parts of how Redis becomes a high availability distributed system. I’ll explain it in a very clear way first, then show a Node.js-style simplified replication code model so you understand it like a real system.

🧠 1. What is Redis replication?

Replication means:

One master Redis node copies all data changes to one or more replica nodes

So:

MASTER (writes)
   ↓
REPLICA 1 (read-only)
REPLICA 2 (read-only)

⚙️ 2. Why replication is needed?

✔ High availability (backup if master fails)
✔ Read scaling (replicas handle reads)
✔ Disaster recovery
✔ Data safety

🔁 3. Core idea (VERY IMPORTANT)

Redis replication is:

❗ NOT data copy
✔ It is command replication (log streaming)

Meaning:

Instead of sending:

user:1 = "A"


It sends:

SET user:1 A

🧩 4. Full replication lifecycle
Step 1: Replica connects
REPLICA → MASTER: PSYNC request

Step 2: Full sync (initial data copy)

Master creates snapshot:

RDB file generated (memory dump)


Then sends:

MASTER → REPLICA: full dataset (RDB)


Replica loads into memory.

Step 3: Incremental sync (real-time)

After sync:

Every write command is streamed:
SET a 1
DEL b
INCR counter

🏗️ 5. Architecture view
            Client
              ↓
           MASTER
        /     |     \
   REPLICA  REPLICA  REPLICA

⚡ 6. Internal working (step-by-step)

When client writes:

SET name Jugal

MASTER does:
1. Update memory
hash["name"] = "Jugal"

2. Append to replication buffer
SET name Jugal

3. Send to replicas (async)
→ REPLICA 1
→ REPLICA 2

🧠 7. Important property

✔ Replication is asynchronous

Meaning:

Master does NOT wait for replicas
Faster performance
Slight delay possible (eventual consistency)
🧪 8. Simple Node.js simulation (Redis-like replication)

We will simulate:

✔ Master
✔ Replica
✔ Command streaming

🏗️ Step 1: Shared memory store
// store.js
class Store {
  constructor() {
    this.data = new Map();
  }

  set(key, value) {
    this.data.set(key, value);
  }

  get(key) {
    return this.data.get(key);
  }
}

module.exports = Store;

🧠 Step 2: MASTER node
// master.js
const Store = require("./store");

class Master {
  constructor() {
    this.store = new Store();
    this.replicas = [];
  }

  addReplica(replica) {
    this.replicas.push(replica);
  }

  set(key, value) {
    // 1. Write to memory
    this.store.set(key, value);

    // 2. Replicate command
    this.replicate(`SET ${key} ${value}`);
  }

  replicate(command) {
    for (const replica of this.replicas) {
      replica.apply(command);
    }
  }

  get(key) {
    return this.store.get(key);
  }
}

module.exports = Master;

🧠 Step 3: REPLICA node
// replica.js
const Store = require("./store");

class Replica {
  constructor(name) {
    this.name = name;
    this.store = new Store();
  }

  apply(command) {
    const [cmd, key, value] = command.split(" ");

    if (cmd === "SET") {
      this.store.set(key, value);
      console.log(`[${this.name}] applied: ${command}`);
    }
  }

  get(key) {
    return this.store.get(key);
  }
}

module.exports = Replica;

🔁 Step 4: Run replication system
// index.js
const Master = require("./master");
const Replica = require("./replica");

const master = new Master();

const replica1 = new Replica("replica1");
const replica2 = new Replica("replica2");

// connect replicas
master.addReplica(replica1);
master.addReplica(replica2);

// write operations
master.set("name", "Jugal");
master.set("age", "22");

console.log("\nMASTER:", master.get("name"));
console.log("REPLICA1:", replica1.get("name"));
console.log("REPLICA2:", replica2.get("name"));

🧪 Output
[replica1] applied: SET name Jugal
[replica2] applied: SET name Jugal
[replica1] applied: SET age 22
[replica2] applied: SET age 22

MASTER: Jugal
REPLICA1: Jugal
REPLICA2: Jugal

🔥 9. What you just built

You implemented:

✔ Master-replica architecture
✔ Command-based replication
✔ Event propagation system
✔ Distributed consistency model

⚙️ 10. Real Redis adds (advanced)

Real Redis also includes:

🔥 1. Partial resync (PSYNC)
If replica disconnects → resumes from offset
🔥 2. Replication backlog buffer
Stores recent commands in memory
🔥 3. RDB full sync fallback
If mismatch → full snapshot again
🔥 4. Replication offset tracking
Ensures no missing commands
🧠 11. Key mental model
MASTER:
  RAM state
  + replication stream (log of writes)

REPLICA:
  applies same log → same state

⚡ 12. One-line FAANG answer

Redis replication works by streaming write commands from the master to replicas asynchronously. Replicas first synchronize using an RDB snapshot, then continuously apply the replication log to stay updated.

🚀 If you want next level

I can go deeper into:

🔥 Option A

👉 
Redis PSYNC + replication backlog internals

🔥 Option B

👉 
How Redis handles replica failure + resync

🔥 Option C

👉 
Build full Redis cluster replication system in Node.js (FAANG-level project)

Just tell 👍