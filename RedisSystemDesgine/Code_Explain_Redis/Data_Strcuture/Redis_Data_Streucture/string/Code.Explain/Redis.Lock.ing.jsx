| Use case         | Why lock?                      |
| ---------------- | ------------------------------ |
| Payment system   | avoid double payment           |
| Inventory update | prevent duplicate stock change |
| API throttling   | reduce DB load                 |
| Job processing   | one worker only                |


Yes 👍 you are thinking in the right direction. Let’s understand Redis Lock for 100 users → only 1 hits DB in a very simple way.

🔒 What is Redis Lock?

Redis Lock means: only ONE request can access a resource at a time

🧠 Problem

Imagine:

100 users request same API
API needs DB call (expensive)
Without lock → all 100 hit DB ❌

We want:

👉 Only 1 request hits DB
👉 Others wait or skip

⚡ Solution: Redis Lock (SET NX)

We use:

SET lock:api "1" NX EX 10
🧠 Meaning:

| Part  | Meaning                  |
| ----- | ------------------------ |
| SET   | store key                |
| NX    | only if NOT exists       |
| EX 10 | auto delete after 10 sec |


🚀 How it works (100 users example)
Step 1: 100 users hit API
User1 → tries lock
User2 → tries lock
User3 → tries lock
...
User100 → tries lock
Step 2: Redis behavior
🟢 First request:
SET lock:api "1" NX → SUCCESS

👉 This user gets lock → goes to DB

🔴 Other 99 requests:
SET lock:api "1" NX → FAIL (already exists)

👉 They DO NOT hit DB

⚙️ Node.js Example (Simple)
const { createClient } = require("redis");
const client = createClient();
client.connect();

async function getData(req, res) {

  // 🔒 Try to get lock
  const lock = await client.set("lock:api", "1", {
    NX: true,
    EX: 10
  });

  if (!lock) {
    return res.send("Busy, try again later");
  }

  // 🔥 ONLY ONE USER REACHES HERE
  const data = await fakeDBCall();

  await client.del("lock:api"); // release lock

  res.send(data);
}

async function fakeDBCall() {
  return { data: "From DB" };
}
🧠 Simple flow
100 users → API
        ↓
Redis lock check
        ↓
1 user → allowed → DB call
99 users → blocked
🔥 Why Redis Lock is powerful?

✔ Prevents DB overload
✔ Handles high traffic
✔ Very fast (in-memory)
✔ Used in production systems