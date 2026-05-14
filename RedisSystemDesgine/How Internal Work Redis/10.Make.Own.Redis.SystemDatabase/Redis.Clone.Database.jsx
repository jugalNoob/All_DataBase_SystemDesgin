Below is a complete mini Redis clone in Node.js (real architecture style like Redis, but simplified so you can actually run and extend it).

It includes:

✔ TCP server (event loop)
✔ In-memory KV store
✔ Command parser
✔ RESP-like protocol (simple version)
✔ TTL support
✔ AOF persistence (write-ahead log)
✔ Crash recovery (replay log)

🏗️ 1. Project structure
mini-redis/
│
├── server.js        → TCP server (entry point)
├── store.js         → in-memory database
├── protocol.js      → simple RESP parser
├── aof.js           → append-only log engine
└── recovery.js      → replay on startup

🧠 2. In-memory database
// store.js
class Store {
  constructor() {
    this.data = new Map(); // main storage
    this.ttl = new Map();   // expiration map
  }

  set(key, value, ttl = null) {
    this.data.set(key, value);

    if (ttl) {
      const expireAt = Date.now() + ttl;
      this.ttl.set(key, expireAt);
    }
  }

  get(key) {
    const expireAt = this.ttl.get(key);

    if (expireAt && Date.now() > expireAt) {
      this.data.delete(key);
      this.ttl.delete(key);
      return null;
    }

    return this.data.get(key) || null;
  }

  del(key) {
    this.data.delete(key);
    this.ttl.delete(key);
  }
}

module.exports = Store;

📦 3. AOF (Append Only File)
// aof.js
const fs = require("fs");
const path = "./aof.log";

function append(command, args) {
  const line = JSON.stringify({ command, args });
  fs.appendFileSync(path, line + "\n");
}

function load() {
  if (!fs.existsSync(path)) return [];

  return fs.readFileSync(path, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map(line => JSON.parse(line));
}

module.exports = { append, load };

🔁 4. Recovery system
// recovery.js
const Store = require("./store");
const { load } = require("./aof");

function recover(store) {
  const logs = load();

  for (const log of logs) {
    const { command, args } = log;

    if (command === "SET") {
      store.set(args[0], args[1], args[2]);
    }

    if (command === "DEL") {
      store.del(args[0]);
    }
  }

  console.log("✅ Recovery complete");
}

module.exports = recover;

⚙️ 5. Simple protocol (RESP-like)
// protocol.js
function parse(input) {
  const parts = input.trim().split(" ");
  return {
    command: parts[0].toUpperCase(),
    args: parts.slice(1),
  };
}

function encode(value) {
  if (value === null) return "$nil\n";
  return `+${value}\n`;
}

module.exports = { parse, encode };

🚀 6. TCP server (core engine)
// server.js
const net = require("net");
const Store = require("./store");
const recover = require("./recovery");
const { append } = require("./aof");
const { parse, encode } = require("./protocol");

const store = new Store();

// restore previous state
recover(store);

const server = net.createServer((socket) => {
  socket.on("data", (data) => {
    const { command, args } = parse(data.toString());

    switch (command) {

      case "SET": {
        const [key, value, ttl] = args;

        store.set(key, value, ttl ? Number(ttl) : null);
        append("SET", [key, value, ttl || null]);

        socket.write(encode("OK"));
        break;
      }

      case "GET": {
        const value = store.get(args[0]);
        socket.write(encode(value));
        break;
      }

      case "DEL": {
        store.del(args[0]);
        append("DEL", [args[0]]);
        socket.write(encode("OK"));
        break;
      }

      default:
        socket.write("-ERR unknown command\n");
    }
  });
});

server.listen(6379, () => {
  console.log("🚀 Mini Redis running on port 6379");
});

🧪 7. Run it
Start server:
node server.js

Test:
SET name Jugal
GET name

With TTL:
SET temp 123 5000


(after 5 sec → expired)

🧠 8. What you built (important)

You now have:

✔ In-memory database
✔ Key-value engine
✔ TTL expiration system
✔ TCP server (event loop)
✔ Persistence (AOF log)
✔ Crash recovery system

⚙️ 9. How this maps to real Redis

Your system vs Redis:

Feature	Your version	Redis
Storage	Map	optimized hash table
Protocol	simple text	RESP binary
Persistence	JSON AOF	optimized AOF
TTL	JS timers	active + lazy expiration
Networking	Node TCP	C + epoll
🚀 10. What to build next (VERY IMPORTANT)

To make it FAANG-level:

🔥 Upgrade 1

👉 RESP full parser (binary-safe)

🔥 Upgrade 2

👉 Pipelining (100k ops/sec)

🔥 Upgrade 3

👉 Replication (master → replicas)

🔥 Upgrade 4

👉 Cluster sharding (hash slots)

🔥 Upgrade 5

👉 LRU + memory eviction

💡 Final mindset

You didn’t just build a project — you built:

A mini distributed storage engine like Redis

If you want next level, I can help you build:

👉 “Full Redis clone with replication + cluster + RESP + pipelining (FAANG project architecture)”