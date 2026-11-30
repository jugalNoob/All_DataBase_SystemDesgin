5. Now combine Sharding + Replica

This is what you commonly see in production.

                 Node.js
                    |
                    v
              Redis Cluster
                    |
       ┌────────────┼────────────┐
       ↓            ↓            ↓
   Primary A     Primary B     Primary C
       |            |            |
       ↓            ↓            ↓
   Replica A     Replica B     Replica C
Sharding
Primary A → some data
Primary B → different data
Primary C → different data
Replication
Primary A → Replica A
Primary B → Replica B
Primary C → Replica C

So:

Sharding = distribute different data

Replication = copy each shard
6. Complete mental model

Imagine:

user:101
   |
   v
Hash slot
   |
   v
Primary A
   |
   +---- Replica A

Another user:

user:500
   |
   v
Hash slot
   |
   v
Primary B
   |
   +---- Replica B

Another:

user:900
   |
   v
Hash slot
   |
   v
Primary C
   |
   +---- Replica C

Therefore:

                 Redis Cluster
                       |
       ┌───────────────┼───────────────┐
       ↓               ↓               ↓
   Primary A       Primary B       Primary C
       |               |               |
       ↓               ↓               ↓
   Replica A       Replica B       Replica C
7. What does the code actually look like?

Your application code stays very simple:

import Redis from "ioredis";

const redis = new Redis.Cluster([
  {
    host: "redis-a",
    port: 6379
  },
  {
    host: "redis-b",
    port: 6379
  },
  {
    host: "redis-c",
    port: 6379
  }
]);

async function createUser() {

  const user = {
    id: 101,
    name: "Jugal"
  };

  await redis.set(
    `user:${user.id}`,
    JSON.stringify(user)
  );

  console.log("User stored");
}

async function getUser(id) {

  const data = await redis.get(`user:${id}`);

  if (!data) {
    return null;
  }

  return JSON.parse(data);
}

You write:

redis.set(...)
redis.get(...)

The Redis Cluster/client handles the routing.

8. One important detail: replicas don't automatically mean your GET uses replicas

This is a common misunderstanding.

Suppose:

Primary A
    |
    ↓
Replica A

You might think:

GET → Replica
SET → Primary

Not necessarily.

Your client/configuration must be set up for replica reads if you want that behavior.

A simple safe model is:

SET → Primary
GET → Primary

while the replica exists mainly for:

High availability
Failover

You can additionally configure/read from replicas when your consistency requirements allow it.

9. Cluster vs Sharding vs Replica in code
Sharding

You use:

const redis = new Redis.Cluster([...]);

Redis distributes keys across cluster nodes.

key A → Node A
key B → Node B
key C → Node C
Replica

Configured in Redis:

replicaof primary-host primary-port
Primary
   ↓
Replica
Cluster

Combines the distributed architecture:

Cluster
├── Primary A
│    └── Replica A
├── Primary B
│    └── Replica B
└── Primary C
     └── Replica C
Easy interview answer

Sharding decides where different data goes, replication keeps copies of that data, and Redis Cluster manages these nodes together with routing and failover.