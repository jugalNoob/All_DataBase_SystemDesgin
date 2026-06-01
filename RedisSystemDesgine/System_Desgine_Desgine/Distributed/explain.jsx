const redis1 = new IORedis({ host: "127.0.0.1", port: 6379 });
const redis2 = new IORedis({ host: "127.0.0.1", port: 6380 });
const redis3 = new IORedis({ host: "127.0.0.1", port: 6381 });

const redlock = new Redlock(
  [redis1, redis2, redis3]
);

is a Distributed Locking System using RedLock.

Why Do We Need It?

Imagine you have 3 Node.js servers:

Load Balancer
      │
 ┌────┼────┐
 ▼    ▼    ▼
Node1 Node2 Node3

All receive requests simultaneously.

Example: Inventory System

Only 1 iPhone left.

Two users buy at the same time.

Without Lock
User A
   │
   ▼
Stock = 1

User B
   │
   ▼
Stock = 1

Both see:

Stock = 1

Both purchase.

Result:

Stock = -1

Overselling problem.

With RedLock

Node1 tries:

Acquire Lock

Success.

Redis1 ✅
Redis2 ✅
Redis3 ✅

Lock acquired.

Node2 tries:

Acquire Lock

Fails.

Must wait.

Flow:

User A
  │
  ▼
Acquire Lock
  │
  ▼
Update Stock
  │
  ▼
Release Lock

User B
  │
  ▼
Wait

Now inventory remains correct.

Why 3 Redis Servers?

Suppose only one Redis server is used.

Node1
  │
  ▼
Redis Lock

Redis crashes.

Lock Lost

Another server may acquire the same lock.

Race condition.

RedLock solves this using majority voting.

Redis1
Redis2
Redis3

Need majority:

2 out of 3

or

3 out of 5

to consider lock valid.

Much safer.

Real Projects
Payment Processing
Payment ID 123

Prevent double payment.

Order Creation
Order ID 456

Prevent duplicate orders.

Ticket Booking
Seat A1

Only one user can reserve.

Inventory
Stock = 1

Prevent overselling.

Cron Jobs

Multiple servers running:

Server1
Server2
Server3

Only one should execute:

Generate Daily Report

RedLock ensures only one server runs it.

Interview Answer
What is RedLock?

RedLock is a distributed locking algorithm that uses multiple independent Redis instances to ensure only one process can execute a critical operation at a time.

Why use it?

To prevent race conditions in distributed systems such as:

Payments
Inventory management
Ticket booking
Order processing
Scheduled jobs
Easy Memory Trick
Redis Cluster
    ↓
Store More Data

RedLock
    ↓
Protect Critical Code
One-Line Summary
RedLock is not for caching.
RedLock is for ensuring that only one server performs a critical operation at a time.