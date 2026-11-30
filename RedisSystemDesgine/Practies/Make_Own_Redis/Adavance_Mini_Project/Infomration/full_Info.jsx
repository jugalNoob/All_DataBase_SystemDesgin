make mini redis database create project how to create step by step explain in deatils 
Mini Redis Database from Scratch in Node.js

This is a very good backend project because you will understand what Redis actually does internally instead of only using:

import Redis from "ioredis";

We will build our own small Redis-like database using Node.js core modules.

The final project will support:

SET
GET
DEL
EXISTS
INCR
EXPIRE
TTL
KEYS
PING
FLUSHALL

Then we will add:

├── TTL / expiration
├── AOF persistence
├── command parser
├── TCP server
├── multiple clients
├── locking/concurrency concepts
├── eviction
└── production architecture concepts
1. First understand what Redis is

At the simplest level:

              Redis

       key              value
        │                 │
        ▼                 ▼
     "name"            "jugal"
     "age"               25
     "city"           "Jammu"

Redis is primarily an in-memory key-value data store.

For example:

SET name jugal

Internally:

name → jugal

Then:

GET name

returns:

jugal

The important thing is:

RAM
 │
 ├── name → jugal
 ├── age  → 25
 └── city → Jammu

Because data is in memory, lookup can be extremely fast.

2. Our mini Redis architecture

We will create:

                     Client
                       │
                       │ TCP
                       ▼
              ┌─────────────────┐
              │  Mini Redis     │
              │     Server      │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Command Parser  │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │ Command Handler │
              └────────┬────────┘
                       │
                       ▼
              ┌─────────────────┐
              │   In-Memory DB  │
              │     Map()       │
              └─────────────────┘

Eventually:

                     Client
                       │
                       ▼
                TCP Mini Redis
                       │
            ┌──────────┴──────────┐
            ▼                     ▼
      Command Parser          AOF Logger
            │                     │
            ▼                     ▼
       Command Engine          append.log
            │
            ▼
        Memory Store
            │
            ▼
          TTL
            │
            ▼
       Expiration Engine
3. Create the project

Create a folder:

mkdir mini-redis
cd mini-redis
npm init -y

Project:

mini-redis/
│
├── package.json
│
└── src/

Create:

src/
├── server.js
├── database.js
├── commands.js
└── parser.js

Later:

mini-redis/
│
├── src/
│   ├── server.js
│   ├── database.js
│   ├── commands.js
│   ├── parser.js
│   ├── ttl.js
│   └── persistence.js
│
├── data/
│   └── appendonly.aof
│
├── package.json
└── README.md
4. Step 1 — Create our database

Normally you might use:

const redis = new Redis();

But we are not going to use Redis.

We will build the storage ourselves.

Create:

src/database.js
class MiniRedis {
  constructor() {
    this.store = new Map();
  }

  set(key, value) {
    this.store.set(key, value);

    return "OK";
  }

  get(key) {
    return this.store.get(key) ?? null;
  }

  del(key) {
    return this.store.delete(key) ? 1 : 0;
  }

  exists(key) {
    return this.store.has(key) ? 1 : 0;
  }

  keys() {
    return [...this.store.keys()];
  }

  flushAll() {
    this.store.clear();

    return "OK";
  }
}

export default MiniRedis;
5. Understand Map()

This is the most important part.

We have:

this.store = new Map();

Suppose we execute:

db.set("name", "jugal");

Memory becomes:

Map

"name" ───────► "jugal"

Another:

db.set("age", "25");

Now:

"name" ───────► "jugal"

"age" ────────► "25"

Another:

db.set("city", "Jammu");

Now:

"name" ───────► "jugal"
"age"  ───────► "25"
"city" ───────► "Jammu"

This is our first mini database.

6. Test our database

Create:

src/test.js
import MiniRedis from "./database.js";

const db = new MiniRedis();

console.log(db.set("name", "jugal"));

console.log(db.get("name"));

console.log(db.exists("name"));

console.log(db.keys());

console.log(db.del("name"));

console.log(db.get("name"));

Run:

node src/test.js

Expected:

OK
jugal
1
[ 'name' ]
1
null
7. Step 2 — Understand SET

Our:

set(key, value) {
  this.store.set(key, value);

  return "OK";
}

When:

SET name jugal

the flow is:

SET name jugal
      │
      ▼
   Parser
      │
      ▼
 command = SET
 key = name
 value = jugal
      │
      ▼
 database.set()
      │
      ▼
 Map.set()
      │
      ▼
"name" → "jugal"
8. Step 3 — GET

Command:

GET name

calls:

get(key) {
  return this.store.get(key) ?? null;
}

Example:

db.set("name", "jugal");

console.log(
  db.get("name")
);

Output:

jugal

If key doesn't exist:

db.get("hello");

returns:

null
9. Step 4 — DEL
del(key) {
  return this.store.delete(key) ? 1 : 0;
}

Example:

SET name jugal

DEL name

Internally:

Before:

name → jugal


DEL name


After:

empty
10. Step 5 — EXISTS
exists(key) {
  return this.store.has(key) ? 1 : 0;
}

Example:

db.set("name", "jugal");

console.log(db.exists("name"));

Output:

1

And:

console.log(db.exists("hello"));

Output:

0
11. Step 6 — Create command engine

Now we need to convert text commands into database operations.

Create:

src/commands.js
export function executeCommand(db, input) {
  const parts = input.trim().split(/\s+/);

  const command = parts[0]?.toUpperCase();

  const args = parts.slice(1);

  switch (command) {
    case "SET": {
      const [key, value] = args;

      if (!key || value === undefined) {
        return "ERR wrong number of arguments";
      }

      return db.set(key, value);
    }

    case "GET": {
      const [key] = args;

      if (!key) {
        return "ERR wrong number of arguments";
      }

      return db.get(key);
    }

    case "DEL": {
      const [key] = args;

      if (!key) {
        return "ERR wrong number of arguments";
      }

      return db.del(key);
    }

    case "EXISTS": {
      const [key] = args;

      if (!key) {
        return "ERR wrong number of arguments";
      }

      return db.exists(key);
    }

    case "KEYS": {
      return db.keys().join(" ");
    }

    case "FLUSHALL": {
      return db.flushAll();
    }

    case "PING": {
      return "PONG";
    }

    default:
      return `ERR unknown command '${command}'`;
  }
}
12. How command parsing works

Suppose user sends:

SET name jugal

This:

input.trim().split(/\s+/);

creates:

[
  "SET",
  "name",
  "jugal"
]

Then:

const command = parts[0].toUpperCase();

becomes:

SET

And:

const args = parts.slice(1);

becomes:

[
  "name",
  "jugal"
]

So:

command
   │
   ▼
 SET

args
 ├── name
 └── jugal
13. Step 7 — Build TCP server

Now comes the interesting part.

Redis is not simply a JavaScript Map.

Redis is a server that clients connect to.

Node.js provides:

net

for TCP networking.

Create:

src/server.js
import net from "node:net";

import MiniRedis from "./database.js";
import { executeCommand } from "./commands.js";

const db = new MiniRedis();

const server = net.createServer((socket) => {
  console.log("Client connected");

  socket.write("Mini Redis Server Ready\r\n");

  socket.on("data", (data) => {
    const input = data.toString().trim();

    console.log("Command:", input);

    const result = executeCommand(db, input);

    socket.write(`${result}\r\n`);
  });

  socket.on("end", () => {
    console.log("Client disconnected");
  });

  socket.on("error", (error) => {
    console.error("Socket error:", error.message);
  });
});

server.listen(6379, () => {
  console.log("Mini Redis running on port 6379");
});

Run:

node src/server.js

You should see:

Mini Redis running on port 6379
14. Connect to our Mini Redis

Because we're using TCP, we can use tools such as telnet or a small Node client.

For example, create:

src/client.js
import net from "node:net";

const client = net.createConnection(
  {
    host: "localhost",
    port: 6379
  },
  () => {
    console.log("Connected");

    client.write("SET name jugal\r\n");
  }
);

client.on("data", (data) => {
  console.log("Server:", data.toString());
});

Run:

node src/client.js

Output:

Connected
Server: Mini Redis Server Ready

Server: OK
15. Better client

Let's make a client where you can type commands.

import net from "node:net";
import readline from "node:readline";

const client = net.createConnection({
  host: "localhost",
  port: 6379
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

client.on("connect", () => {
  console.log("Connected to Mini Redis");

  ask();
});

client.on("data", (data) => {
  console.log("Redis:", data.toString().trim());

  ask();
});

function ask() {
  rl.question("mini-redis> ", (command) => {
    client.write(command + "\r\n");
  });
}

Now:

node src/client.js

You can type:

mini-redis> SET name jugal

Response:

Redis: OK

Then:

mini-redis> GET name

Response:

Redis: jugal

Then:

mini-redis> EXISTS name

Response:

Redis: 1

Then:

mini-redis> DEL name

Response:

Redis: 1

Then:

mini-redis> GET name

Response:

Redis: null
16. Our first complete architecture

We now have:

                  client.js
                     │
                     │ TCP
                     ▼
              ┌───────────────┐
              │   server.js   │
              │ TCP Server    │
              └───────┬───────┘
                      │
                      ▼
              ┌───────────────┐
              │ commands.js   │
              │ Command Parser│
              └───────┬───────┘
                      │
                      ▼
              ┌───────────────┐
              │ database.js   │
              │   Map()       │
              └───────────────┘

This is already a small Redis-like database server.

17. But there is a major problem

Our database is only in RAM.

Suppose:

SET name jugal
SET age 25

Memory:

RAM

name → jugal
age  → 25

Now server crashes:

       💥 SERVER CRASH
              │
              ▼
          RAM LOST

Everything disappears.

Restart:

GET name

returns:

null

Real Redis solves this using persistence mechanisms such as RDB snapshots and AOF.

We can implement a simplified AOF.

18. Step 8 — Add AOF persistence

AOF means:

Append Only File

Concept:

SET name jugal

We save:

SET name jugal

to a file.

Then:

SET age 25

save:

SET name jugal
SET age 25

Then:

DEL name

save:

SET name jugal
SET age 25
DEL name

When server starts:

AOF
 │
 ▼
Read commands
 │
 ▼
Replay commands
 │
 ▼
Rebuild memory
19. Create persistence module

Create:

src/persistence.js
import fs from "node:fs";

const file = "./data/appendonly.aof";

fs.mkdirSync("./data", {
  recursive: true
});

export function appendCommand(command) {
  fs.appendFileSync(
    file,
    command + "\n"
  );
}

export function loadCommands() {
  if (!fs.existsSync(file)) {
    return [];
  }

  const data = fs.readFileSync(
    file,
    "utf8"
  );

  return data
    .split("\n")
    .filter(Boolean);
}
20. Modify command execution

We need to save write commands.

import { appendCommand } from "./persistence.js";

export function executeCommand(db, input) {
  const parts = input.trim().split(/\s+/);

  const command = parts[0]?.toUpperCase();

  const args = parts.slice(1);

  switch (command) {

    case "SET": {
      const [key, value] = args;

      if (!key || value === undefined) {
        return "ERR wrong number of arguments";
      }

      const result = db.set(key, value);

      appendCommand(`SET ${key} ${value}`);

      return result;
    }

    case "GET": {
      const [key] = args;

      return db.get(key);
    }

    case "DEL": {
      const [key] = args;

      const result = db.del(key);

      appendCommand(`DEL ${key}`);

      return result;
    }

    case "EXISTS": {
      const [key] = args;

      return db.exists(key);
    }

    case "KEYS": {
      return db.keys().join(" ");
    }

    case "FLUSHALL": {

      const result = db.flushAll();

      appendCommand("FLUSHALL");

      return result;
    }

    case "PING":
      return "PONG";

    default:
      return `ERR unknown command '${command}'`;
  }
}
21. Problem with AOF

Suppose:

SET name jugal
SET name jugal
SET name jugal
SET name jugal
SET name jugal

AOF contains:

SET name jugal
SET name jugal
SET name jugal
SET name jugal
SET name jugal

That's unnecessary.

The final state is simply:

name → jugal

Real databases have more sophisticated persistence mechanisms.

But for learning, this is perfect.

22. Step 9 — Load AOF when server starts

Modify server.js.

import net from "node:net";

import MiniRedis from "./database.js";

import {
  loadCommands
} from "./persistence.js";

import {
  executeCommand
} from "./commands.js";

const db = new MiniRedis();

const commands = loadCommands();

for (const command of commands) {

  console.log(
    "Replaying:",
    command
  );

  executeCommandWithoutPersistence(
    db,
    command
  );
}

function executeCommandWithoutPersistence(
  db,
  input
) {

  const parts =
    input.trim().split(/\s+/);

  const command =
    parts[0]?.toUpperCase();

  const args =
    parts.slice(1);

  switch (command) {

    case "SET":
      db.set(args[0], args[1]);
      break;

    case "DEL":
      db.del(args[0]);
      break;

    case "FLUSHALL":
      db.flushAll();
      break;
  }
}

const server = net.createServer((socket) => {

  console.log("Client connected");

  socket.write(
    "Mini Redis Server Ready\r\n"
  );

  socket.on("data", (data) => {

    const input =
      data.toString().trim();

    console.log(
      "Command:",
      input
    );

    const result =
      executeCommand(db, input);

    socket.write(
      `${result}\r\n`
    );
  });

});

server.listen(6379, () => {

  console.log(
    "Mini Redis running on port 6379"
  );

});

Now:

Server starts
      │
      ▼
Read appendonly.aof
      │
      ▼
Replay SET/DEL commands
      │
      ▼
Rebuild Map
      │
      ▼
Accept clients
23. Step 10 — Add TTL

Now we reach one of the most important Redis concepts.

You already know TTL from using Redis.

Example:

SET session:123 abc
EXPIRE session:123 60

Meaning:

session:123
     │
     ▼
   abc

expires in 60 seconds

After 60 seconds:

session:123 → deleted
24. How should our database store TTL?

Instead of only:

store

we create:

this.store = new Map();

this.expiry = new Map();

Example:

store

name → jugal


expiry

name → 1791280000000

The expiry value is a timestamp.

25. Update database
class MiniRedis {

  constructor() {

    this.store = new Map();

    this.expiry = new Map();
  }

  set(key, value) {

    this.store.set(key, value);

    this.expiry.delete(key);

    return "OK";
  }

  get(key) {

    this.checkExpiry(key);

    return this.store.get(key) ?? null;
  }

  del(key) {

    this.expiry.delete(key);

    return this.store.delete(key)
      ? 1
      : 0;
  }

  exists(key) {

    this.checkExpiry(key);

    return this.store.has(key)
      ? 1
      : 0;
  }

  expire(key, seconds) {

    if (!this.store.has(key)) {
      return 0;
    }

    const expireAt =
      Date.now() +
      Number(seconds) * 1000;

    this.expiry.set(
      key,
      expireAt
    );

    return 1;
  }

  ttl(key) {

    this.checkExpiry(key);

    if (!this.store.has(key)) {
      return -2;
    }

    if (!this.expiry.has(key)) {
      return -1;
    }

    const expireAt =
      this.expiry.get(key);

    const remaining =
      Math.ceil(
        (expireAt - Date.now()) / 1000
      );

    return remaining;
  }

  checkExpiry(key) {

    const expireAt =
      this.expiry.get(key);

    if (!expireAt) {
      return;
    }

    if (Date.now() >= expireAt) {

      this.store.delete(key);

      this.expiry.delete(key);
    }
  }

  keys() {

    for (const key of this.store.keys()) {
      this.checkExpiry(key);
    }

    return [
      ...this.store.keys()
    ];
  }

  flushAll() {

    this.store.clear();

    this.expiry.clear();

    return "OK";
  }
}

export default MiniRedis;
26. Understand TTL carefully

Suppose:

SET session abc

Memory:

store:

session → abc

Then:

EXPIRE session 10

Memory:

store:

session → abc


expiry:

session → timestamp

After 10 seconds:

store:

session → ❌

expiry:

session → ❌
27. Add EXPIRE command

Inside commands.js:

case "EXPIRE": {

  const [key, seconds] = args;

  if (!key || !seconds) {
    return "ERR wrong number of arguments";
  }

  return db.expire(
    key,
    Number(seconds)
  );
}
28. Add TTL command
case "TTL": {

  const [key] = args;

  if (!key) {
    return "ERR wrong number of arguments";
  }

  return db.ttl(key);
}

Now:

SET session abc

EXPIRE session 30

TTL session

Could return:

29

Then:

TTL session

returns:

20

Then:

TTL session

returns:

5

Then:

TTL session

returns:

-2

because key expired.

29. Important Redis concept: lazy expiration

Notice something interesting.

We didn't create:

setInterval(...)

for every key.

Instead:

GET session

calls:

checkExpiry("session")

This is called a form of lazy expiration.

Concept:

GET key
   │
   ▼
Does key have expiry?
   │
   ├── NO → return value
   │
   └── YES
        │
        ▼
    expired?
      │
      ├── NO → return value
      │
      └── YES → delete

Real Redis uses expiration mechanisms that are more sophisticated, including active expiration.

30. Step 11 — Add INCR

This is another important Redis command.

SET counter 10

INCR counter

Result:

11

Again:

INCR counter

Result:

12

Implement:

incr(key) {

  this.checkExpiry(key);

  const current =
    this.store.get(key);

  if (current === undefined) {

    this.store.set(key, "1");

    return 1;
  }

  const number =
    Number(current);

  if (Number.isNaN(number)) {

    throw new Error(
      "value is not an integer"
    );
  }

  const newValue =
    number + 1;

  this.store.set(
    key,
    String(newValue)
  );

  return newValue;
}

Then command:

case "INCR": {

  const [key] = args;

  if (!key) {
    return "ERR wrong number of arguments";
  }

  try {

    return db.incr(key);

  } catch (error) {

    return `ERR ${error.message}`;
  }
}
31. Why INCR is useful

This is why Redis is commonly used for:

Rate Limiting
Counters
Views
Likes
API usage
Request counts

For example:

API request

      │
      ▼
INCR requests:user:123
      │
      ▼
125

Then:

INCR requests:user:123

becomes:

126
32. Add eviction later

Now we can build another important Redis feature:

Cache Eviction

You recently studied:

LRU
LFU
FIFO
TTL

We can implement those ourselves.

For example, suppose memory limit is:

MAX = 3 keys

And we have:

A
B
C

Then:

SET D

Our mini Redis needs to decide:

Which key should disappear?

For LRU:

Least Recently Used

Maybe:

A ← old
B
C ← recently used

Then:

SET D

removes:

A

Result:

B
C
D

This would be an excellent next stage of the project.

33. Final project architecture

After completing all stages:

                         CLIENT
                           │
                           │ TCP
                           ▼
                ┌─────────────────────┐
                │     TCP SERVER      │
                │      server.js      │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │   COMMAND PARSER    │
                │     commands.js     │
                └──────────┬──────────┘
                           │
            ┌──────────────┼───────────────┐
            │              │               │
            ▼              ▼               ▼
          SET/GET         TTL             INCR
            │              │               │
            └──────────────┼───────────────┘
                           ▼
                ┌─────────────────────┐
                │    MEMORY STORE     │
                │       Map()         │
                └──────────┬──────────┘
                           │
                    ┌──────┴──────┐
                    ▼             ▼
                  TTL          EVICTION
                    │             │
                    ▼             ▼
               EXPIRATION       LRU/LFU
                           │
                           ▼
                ┌─────────────────────┐
                │    PERSISTENCE      │
                │       AOF           │
                └─────────────────────┘
34. Complete project roadmap

I recommend building it in this exact order:

Level 1 — Basic database
1. Map()
2. SET
3. GET
4. DEL
5. EXISTS
6. KEYS
7. FLUSHALL
Level 2 — Server
8. TCP server
9. TCP client
10. command parser
11. multiple clients
Level 3 — Redis features
12. INCR
13. DECR
14. EXPIRE
15. TTL
16. PERSIST
Level 4 — Persistence
17. AOF
18. startup recovery
19. command replay
20. AOF rewrite
Level 5 — Data structures

Then implement:

Strings
Lists
Sets
Sorted Sets
Hashes

For example:

SET user:name jugal

LPUSH users jugal
LPUSH users anku

SADD skills node
SADD skills redis

HSET user:1 name jugal
HSET user:1 age 25
35. Level 6 — Cache eviction

Implement:

FIFO
LRU
LFU
TTL

Architecture:

              Memory Limit
                   │
                   ▼
             ┌───────────┐
             │   Store   │
             └─────┬─────┘
                   │
             memory full?
                   │
                   ▼
            Eviction Policy
             /    |    \
            /     |     \
          LRU    LFU    FIFO
36. Level 7 — Production concepts

Then we can make the project much more serious:

Persistence
     │
     ├── AOF
     └── Snapshot

Memory
     │
     ├── Max memory
     └── Eviction

Networking
     │
     ├── TCP
     └── Connection handling

Reliability
     │
     ├── graceful shutdown
     ├── recovery
     └── error handling

Performance
     │
     ├── benchmarks
     ├── concurrent clients
     └── memory measurement
37. Level 8 — Mini Redis Cluster

Finally, we can build a simplified Redis Cluster:

                    Client
                      │
                      ▼
              ┌──────────────┐
              │   Router     │
              └──────┬───────┘
                     │
          ┌──────────┼──────────┐
          ▼          ▼          ▼
       Node A      Node B      Node C
       shard 1     shard 2     shard 3
          │          │          │
          ▼          ▼          ▼
        Map()       Map()       Map()

For example:

hash("user:1") → Node A

hash("user:2") → Node C

hash("user:3") → Node B

Then we can add:

Replication
Failover
Leader/Follower
Consistent hashing
Hash slots
Cluster health
Node failure
Recovery

That will connect directly with the distributed Redis/system-design concepts you're learning.

38. What you will learn from this project

This single project teaches you much more than SET and GET.

You'll understand:

Concept	What you learn
Map()	In-memory storage
TCP	How Redis clients communicate
Parser	How commands are interpreted
TTL	Expiration
INCR	Atomic-style counters
AOF	Persistence
LRU	Cache eviction
LFU	Frequency-based eviction
Memory limit	Cache management
Multiple clients	Concurrent connections
Event loop	Node.js networking
Sharding	Distributed Redis
Replication	High availability
Failover	Distributed failure handling
The most important learning path
              MINI REDIS
                   │
                   ▼
              Map Storage
                   │
                   ▼
              TCP Server
                   │
                   ▼
             Command Parser
                   │
                   ▼
             TTL + INCR
                   │
                   ▼
              Persistence
                   │
                   ▼
            LRU / LFU / FIFO
                   │
                   ▼
             Data Structures
                   │
                   ▼
            Multiple Clients
                   │
                   ▼
               Sharding
                   │
                   ▼
             Replication
                   │
                   ▼
              Failover
                   │
                   ▼
           DISTRIBUTED REDIS

I would build this as one project rather than jumping directly to Cluster. The first milestone should be a clean single-node Mini Redis with TCP + SET/GET/DEL/EXPIRE/TTL/INCR, because once you understand that, Redis Cluster and failure handling become much easier to understand.