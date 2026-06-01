In Interviews

If asked:

"Is this code creating a Redis Cluster?"

Answer:

No. It creates multiple standalone Redis instances and uses them with RedLock for distributed locking. A Redis Cluster requires cluster-enabled Redis nodes and is typically connected using new Redis.Cluster(...).

Easy Memory Trick
RedLock
   ↓
Locking System

Redis Cluster
   ↓
Data Storage System

So your code is:

Application
     │
     ▼
RedLock
     │
 ┌───┼───┐
 ▼   ▼   ▼
R1  R2  R3

Distributed locking architecture, not Redis Cluster architecture.