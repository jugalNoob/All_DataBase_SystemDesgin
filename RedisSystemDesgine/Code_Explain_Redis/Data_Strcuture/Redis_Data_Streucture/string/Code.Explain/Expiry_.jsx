| Command | Meaning          |
| ------- | ---------------- |
| EXPIRE  | set timer        |
| TTL     | check timer      |
| SETEX   | set + timer      |
| PSETEX  | set + fast timer |


const { createClient } = require("redis");

const client = createClient();
client.connect();

async function run() {

  // 🔥 SET + EXPIRE
  await client.set("token", "abc123");
  await client.expire("token", 10); // 10 sec

  // 🔥 check TTL
  const ttl = await client.ttl("token");
  console.log("Time left:", ttl);

  // 🔥 SETEX (shortcut)
  await client.setEx("token2", 20, "xyz456");

  // 🔥 PSETEX (milliseconds)
  await client.pSetEx("token3", 5000, "pqr789");

  // 🔥 check value
  const val = await client.get("token");
  console.log("Token value:", val);
}

run();


🧠 How it works internally (VERY SIMPLE)
Step 1: Store key in Redis memory
Step 2: Attach timer (TTL)
Step 3: When time ends → Redis deletes key automatically


⏰ 1. EXPIRE → set expiry time


Code
await client.set("token", "abc123");

await client.expire("token", 60); // 60 seconds
🧠 Simple explanation
First: store value
Then: set expiry = 60 sec
After 60 sec → Redis automatically deletes key
Result flow:
token = "abc123"
(after 60 sec → deleted automatically)




⏰ 2. TTL → check remaining time


Code
const timeLeft = await client.ttl("token");

console.log(timeLeft);
🧠 Simple explanation
Shows how many seconds left
Example output:
45   → means 45 seconds left
-1   → key not exists
-2   → no expiry set



⏰ 3. SETEX → set value + expiry together

Code
await client.setEx("token", 60, "abc123");
🧠 Simple explanation

👉 One step:

set value
set expiry (60 sec)
Equivalent of:
SET token "abc123"
EXPIRE token 60


⏰ 4. PSETEX → expiry in milliseconds


Code
await client.pSetEx("token", 5000, "abc123");
🧠 Simple explanation
5000 ms = 5 seconds
very precise expiry