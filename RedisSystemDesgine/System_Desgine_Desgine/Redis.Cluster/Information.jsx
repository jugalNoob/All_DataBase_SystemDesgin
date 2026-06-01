What is Redis Cluster?

Redis Cluster is used when one Redis
 server is not enough.

Problems with a single Redis:

Redis
  │
  ├─ Memory Full ❌
  ├─ Too Much Traffic ❌
  └─ Server Failure ❌

Solution:

Redis Cluster
Simple Example

Suppose you have:

100 Million Users

A single Redis server may not hold all data.

So we split data across multiple Redis nodes.

             Redis Cluster

        ┌──────────────┐
        │ Application  │
        └──────┬───────┘
               │
      ┌────────┼────────┐
      ▼        ▼        ▼

   Node A   Node B   Node C
How Data is Stored

Redis Cluster uses:

16384 Hash Slots

Every key is assigned to one slot.

Example:

user:1
user:2
user:3

Redis calculates:

HASH(user:1)
HASH(user:2)
HASH(user:3)

Then maps to slots.

Example:

Slot 1000  → Node A
Slot 7000  → Node B
Slot 15000 → Node C
Visual
16384 Slots

0 -------------------- 5460
            │
            ▼
         Node A

5461 ----------------- 10922
            │
            ▼
         Node B

10923 ---------------- 16383
            │
            ▼
         Node C
Request Flow

Application:

await redis.set("user:101", data);

Flow:

App
 │
 ▼
Redis Cluster
 │
 ▼
Hash Key
 │
 ▼
Find Slot
 │
 ▼
Correct Node

Automatically routed.