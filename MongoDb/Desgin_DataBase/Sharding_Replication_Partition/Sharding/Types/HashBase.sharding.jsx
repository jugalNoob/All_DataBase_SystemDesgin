Great question — this is very important for interviews 👍

Let’s break down how Hash Sharding works in a simple, real-world way.

⚡ How Hash Sharding Works (Step-by-Step)
1️⃣ You Choose a Shard Key

Example:

user_id

2️⃣ MongoDB Applies a Hash Function

Instead of using the raw value, MongoDB does:

hash(user_id)


👉 This converts your key into a random-looking number

Example:

user_id = 101  → hash = 839274
user_id = 102  → hash = 129837
user_id = 103  → hash = 555111

3️⃣ Data is Distributed Across Shards

Now MongoDB distributes based on hash ranges:

Shard1 → hash range 0 – 300000
Shard2 → hash range 300001 – 600000
Shard3 → hash range 600001 – 900000


So:

user_id 101 → 839274 → Shard3
user_id 102 → 129837 → Shard1
user_id 103 → 555111 → Shard2


👉 Data is randomly spread across all nodes

🔥 Why This Gives Perfect Load Balancing
❌ Problem in Range Sharding
user_id increasing → all new data goes to last shard
→ one server overloaded 😓

✅ In Hash Sharding

Even if IDs are sequential:

101 → Shard3
102 → Shard1
103 → Shard2
104 → Shard1
105 → Shard3


👉 Writes are distributed across all shards evenly

📊 Visual Idea
Incoming writes:
101, 102, 103, 104, 105

After hashing:

Shard1 → 102, 104
Shard2 → 103
Shard3 → 101, 105


👉 No hotspot
👉 All nodes used equally

⚡ Why It's Best for Scale
Handles high traffic systems
Works great for:
Social media apps
Messaging systems
High write APIs
Automatically balances:
CPU
Memory
Disk
⚠️ Tradeoff (Important)
Range Query Problem ❗

If you run:

find users where user_id between 100 and 200


👉 MongoDB must check ALL shards 😬

Because hash destroyed ordering.

🧠 Interview One-Line Answer

👉
“Hash sharding uses a hash function on the shard key to distribute data evenly across shards, preventing hotspots and ensuring balanced load, but it sacrifices efficient range queries.”