Sharding in Redis means splitting data across multiple Redis nodes so no single machine stores everything.

Let’s break it properly like a real system design answer.

🧠 1. What is Redis sharding?

Sharding =

“Divide keys across multiple Redis servers based on a rule”

Instead of:

1 Redis → all data


You get:

Redis A → part of data
Redis B → part of data
Redis C → part of data

⚙️ 2. How Redis actually does sharding (IMPORTANT)

Redis uses:

🔢 👉 Hash Slot system (16,384 slots)

Every key is assigned a slot:

slot = CRC16(key) % 16384

🧩 3. Cluster sharding architecture
            CLIENT
               |
     ----------------------
     |         |          |
   Node A    Node B     Node C
 (0–5k)     (5k–10k)   (10k–16k)


Each node owns a range of hash slots

🔁 4. Step-by-step sharding flow
Example:
SET user:1 "A"
SET user:2 "B"

Step 1: compute slot
user:1 → CRC16(user:1) % 16384 = 42
user:2 → slot = 9000

Step 2: map slot to node
slot 42   → Node A
slot 9000 → Node B

Step 3: client routes request
Client → Node A (for user:1)
Client → Node B (for user:2)

🧠 5. Key idea

👉 Redis does NOT randomly distribute data
👉 It uses deterministic hashing

So same key ALWAYS goes to same node.

⚙️ 6. How to enable sharding in Redis (real setup)

You don’t “turn on sharding” manually.

You create a Redis Cluster:

redis-server --cluster-enabled yes


Or using CLI:

redis-cli --cluster create \
  127.0.0.1:7000 \
  127.0.0.1:7001 \
  127.0.0.1:7002 \
  --cluster-replicas 1

🏗️ 7. Cluster automatically assigns slots

After setup:

Node 1 → slots 0–5460
Node 2 → slots 5461–10922
Node 3 → slots 10923–16383

🔁 8. What happens on write?
SET name Jugal


Flow:

compute hash slot
find node owning slot
send request directly to that node
store in memory
⚡ 9. What happens on wrong node?

If client sends request to wrong node:

Redis responds:

MOVED 12182 127.0.0.1:7002


Client then automatically reroutes.

🧠 10. Sharding vs replication (VERY IMPORTANT)




| Feature       | Sharding    | Replication       |
| ------------- | ----------- | ----------------- |
| Purpose       | split data  | copy data         |
| scale         | horizontal  | high availability |
| data          | distributed | duplicated        |
| Redis feature | cluster     | replicaof         |




🔥 11. Real architecture (production)
          CLIENT
             |
     Redis Cluster Router
        /     |      \
     Node A  Node B  Node C
       |        |        |
   Replica   Replica   Replica


So production =

✔ Sharding + Replication together

🧠 12. Simple mental model

Think:

Replication:

“Same book copied in multiple libraries”

Sharding:

“Different books stored in different libraries”

⚙️ 13. Why Redis uses 16384 slots

Redis uses:

16384 slots


Because:

power of 2 system
fast modulo hashing
easy migration between nodes
balanced distribution
🚀 14. Real system flow (FAANG level answer)
Client
  ↓
Hash key → slot
  ↓
Slot → node mapping
  ↓
Send request to node
  ↓
Node stores data in memory

💡 15. If you want to implement sharding (Node.js idea)

You would build:

function getNode(key) {
  const hash = crc16(key);
  const slot = hash % 16384;

  if (slot < 5000) return "nodeA";
  if (slot < 10000) return "nodeB";
  return "nodeC";
}

🚀 16. Interview-ready answer

Redis sharding works by dividing the keyspace into 16,384 hash slots. Each key is mapped to a slot using CRC16 hashing, and each Redis node is assigned a range of slots. Clients route requests directly to the node responsible for that slot, enabling horizontal scaling.

💡 If you want next level

I can show you:

🔥 Option A

👉 Build Redis Cluster sharding simulator in Node.js

🔥 Option B

👉 How slot migration works during scaling

🔥 Option C

👉 Redis vs MongoDB sharding deep comparison

🔥 Option D

👉 FAANG system design: Instagram with Redis cluster