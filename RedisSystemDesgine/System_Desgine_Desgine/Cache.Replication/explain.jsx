Redis Replication (Easy Explanation)

Redis Replication means:

One Redis copies data to other Redis servers.
Architecture
          Primary (Master)
                 │
        ┌────────┴────────┐
        ▼                 ▼
   Replica 1         Replica 2

When data is written:

SET user:1 "Jugal"

Flow:

Application
     │
     ▼
Primary Redis
     │
     ▼
Replication
     │
 ┌───┴───┐
 ▼       ▼
Replica1 Replica2

All replicas receive the same data.

Why Use Replication?
1. High Availability

If Primary crashes:

Primary ❌

A replica can become the new primary.

Replica1
    │
    ▼
New Primary

Application continues working.

2. Read Scaling

Suppose:

1000 Writes/sec
100000 Reads/sec

Instead of reading from one Redis:

Primary

Read from replicas:

             Primary
                │
      ┌─────────┴─────────┐
      ▼                   ▼
  Replica1           Replica2

 Reads Here        Reads Here

This reduces load on the primary.

Example

User Profile Cache

user:1
user:2
user:3

Write:

await primary.set("user:1", data);

Read:

await replica.get("user:1");
Node.js Example
Primary
import Redis from "ioredis";

const primary = new Redis({
  host: "localhost",
  port: 6379
});
Replica
const replica = new Redis({
  host: "localhost",
  port: 6380
});

Write:

await primary.set("user:1", "Jugal");

Read:

const user = await replica.get("user:1");
Cache Replication in System Design
Instagram
Feed Cache

Millions of reads.

Primary
   │
   ├── Replica1
   ├── Replica2
   └── Replica3

Writes:

Primary

Reads:

Replicas
E-Commerce
Product Cache

Many users view products.

Primary
   │
   ▼
Replicas

Most GET requests hit replicas.

Replication vs Cluster
Replication
Primary
   │
 ┌─┴─┐
 ▼   ▼
R1   R2

Data:

Primary = All Data
R1      = All Data
R2      = All Data

Copies.

Purpose:

High Availability
Read Scaling
Cluster
N1   N2   N3

Data:

N1 = Some Data
N2 = Some Data
N3 = Some Data

Split.

Purpose:

Horizontal Scaling
More Memory
More Throughput
Real Interview Answer
What is Redis Replication?

Redis Replication is a mechanism where one Redis primary asynchronously copies data to one or more replica nodes. It is used for high availability, failover, backup, and read scaling.

When do we use it?
Read-heavy systems
High availability requirements
Cache redundancy
Disaster recovery
Examples
User profile cache
Product catalog cache
Feed cache
Session cache
Easy Memory Trick
Replication
      ↓
Copy Data

Cluster
      ↓
Split Data
Replication
Primary → Replica → Replica

Same Data Everywhere
Cluster
Node1 → Users
Node2 → Products
Node3 → Orders

Data Split Across Nodes

So:

Redis Replication
=
Copy the same cache to multiple Redis servers
=
High Availability + Read Scaling