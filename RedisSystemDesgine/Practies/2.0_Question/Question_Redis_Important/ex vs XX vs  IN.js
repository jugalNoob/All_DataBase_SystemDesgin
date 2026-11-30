Good — this is a very important Redis interview 
concept, and I’ll make it super simple +
 practical so you remember it forever.


🧠 Think of Redis like a smart storage box


redis.set(key, value, options)


Now the options:

🔥 1. SET → “Store this value”
await redis.set("user:1", "Jugal");


👉 Meaning:

Put data in Redis

🔥 2. EX → “Auto delete after time (seconds)”

await redis.set("user:1", "Jugal", "EX", 60);



👉 Meaning:

Store + delete after 60 seconds

🧠 Think:

Cache data

Temporary storage



🔥 3. NX → “Only set if NOT exists”


await redis.set("user:1", "Jugal", "NX");


👉 Meaning:

Only save if key does NOT exist

📌 Real-life use:


Prevent duplicate work


await redis.set("lock:job1", "running", "NX");

If already running → won’t overwrite

Used in:

Background jobs

Kafka consumers

Cron jobs


🔥 4. XX → “Only set if EXISTS”


await redis.set("user:1", "Updated", "XX" ,{ex:10});


👉 Meaning:

Only update if key already exists

📌 Real-life use:
Update cache safely
Avoid creating new data accidentally

⚡ 🔥 COMBINATION (VERY IMPORTANT)
NX + EX (Most used in real systems)
await redis.set("lock:payment", "processing", "NX", "EX", 30);




👉 Meaning:

Only create if not exists
Auto expire after 30 sec
🧠 Why this is powerful?

👉 Prevents:

Duplicate payment
Multiple workers doing same job
💥 Easy Memory Trick



| Option | Meaning   | Easy Think       |
| ------ | --------- | ---------------- |
| SET    | Save data | “Store”          |
| EX     | Expire    | “Delete later”   |
| NX     | Not exist | “Only if new”    |
| XX     | Exist     | “Only if update” |



🔥 Real Example (Your Node.js Project)
Cache API response
// Save cache for 1 min
await redis.set("posts", JSON.stringify(data), "EX", 60);

Prevent duplicate API calls
const lock = await redis.set("lock:api", "1", "NX", "EX", 10);

if (!lock) {
  console.log("Already running...");
  return;
}

🚀 Interview Answer (Perfect)

If interviewer asks:

👉 “Explain Redis SET options”

You say:

Redis SET supports options like:

EX → expiry time
NX → set only if key doesn’t exist
XX → set only if key exists
These are used for caching, locking, and preventing duplicate processing in distributed systems.