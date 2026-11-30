Your code is using Redis Cluster with ioredis. This is a good starting point. Now let's make it more advanced, like companies use Redis in production.

First, understand one important difference:
- Single Redis: One Redis server handles all keys.
- Redis Cluster: Multiple Redis nodes distribute keys using hash slots (sharding).
- Redis Replication: Master nodes have replica nodes for high availability.
1. Redis Single vs Cluster
Single Redis
Redis Server :6379

All keys stored on one server


Redis Cluster (Sharding)
Node 1

:6379
Shard


Node 2

:6378
Shard


Node 3

:6377
Shard



Redis distributes keys across nodes using 16,384 hash slots.

2. Advanced Redis Cluster connection
Your code can be improved with:
- Environment variables
- Retry strategy
- Connection timeout
- Reconnection handling
- Cluster failover
- Read from replicas
- Error handling
redis.ts
import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

const redisClient = new Redis.Cluster(
  [
    {
      host: "127.0.0.1",
      port: 6379,
    },
    {
      host: "127.0.0.1",
      port: 6378,
    },
    {
      host: "127.0.0.1",
      port: 6377,
    },
  ],
  {
    // Retry cluster connection
    clusterRetryStrategy(times) {
      return Math.min(times * 100, 2000);
    },

    // Read data from replicas when possible
    scaleReads: "slave",

    // Redis connection settings
    redisOptions: {
      password: process.env.REDIS_PASSWORD || undefined,
      connectTimeout: 10000,
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,

      retryStrategy(times) {
        return Math.min(times * 200, 3000);
      },
    },

    // Automatically reconnect
    slotsRefreshTimeout: 2000,
  }
);

redisClient.on("connect", () => {
  console.log("Redis Cluster connecting...");
});

redisClient.on("ready", () => {
  console.log("Redis Cluster ready!");
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err.message);
});

redisClient.on("node error", (err, node) => {
  console.error("Node Error:", node, err.message);
});

export default redisClient;


.env
REDIS_PASSWORD=


Note: scaleReads: "slave" is the older ioredis option name; it means replicas. Replica reads can return slightly stale data.
3. Important: Redis Cluster architecture
In production, you normally use master and replica nodes.







dev.to


Example:
Master	Replica
Master 1 :6379	Replica 1 :6380
Master 2 :6379	Replica 2 :6380
Master 3 :6379	Replica 3 :6380

Each master owns a portion of the 16,384 hash slots.

If Master 1 fails, its replica can be promoted to master, provided cluster quorum and failover conditions are met.

Important: Your original three-node configuration is not automatically a production-ready cluster. You need to create and configure an actual Redis Cluster, with cluster mode enabled and appropriate master/replica topology.
4. Advanced Redis operations
Now let's create reusable Redis functions.

redis.service.ts
import redisClient from "./redis";

// SET
export const setCache = async (
  key: string,
  value: unknown,
  ttl = 3600
) => {
  return redisClient.set(
    key,
    JSON.stringify(value),
    "EX",
    ttl
  );
};

// GET
export const getCache = async (key: string) => {
  const data = await redisClient.get(key);

  return data ? JSON.parse(data) : null;
};

// DELETE
export const deleteCache = async (key: string) => {
  return redisClient.del(key);
};

// CHECK KEY
export const existsCache = async (key: string) => {
  return redisClient.exists(key);
};

// TTL
export const getCacheTTL = async (key: string) => {
  return redisClient.ttl(key);
};

// INCREMENT
export const incrementCache = async (key: string) => {
  return redisClient.incr(key);
};

// HEALTH CHECK
export const redisHealth = async () => {
  return redisClient.ping();
};


5. Advanced Redis concepts to learn
These are important for backend developer interviews and production systems.
Concept	Purpose
Redis Cluster	Horizontal scaling and sharding
Replication	High availability
Sentinel	Automatic master monitoring and failover for non-cluster deployments
Pipeline	Execute multiple commands efficiently
Transactions	Group commands using MULTI/EXEC
Lua Scripts	Execute atomic server-side logic
Pub/Sub	Real-time messaging
Streams	Persistent event messaging
Distributed Locks	Coordinate multiple servers
Rate Limiting	Limit API requests
Cache Invalidation	Keep cached data fresh
Hash Slots	Distribute keys across cluster nodes

6. What I recommend learning next
Advanced Redis learning roadmap
1. Redis Cluster + Sharding
   
   Master nodes, replicas, hash slots, resharding.
2. Redis Pipeline + Transactions
   
   MULTI, EXEC, WATCH, pipeline.

   
3. Redis Lua Scripts
   
   Atomic operations and concurrency.
4. Distributed Lock
   
   Multiple Node.js servers accessing shared resources.
5. Advanced Rate Limiting
   
   Fixed window, sliding window, token bucket.
6. Redis Streams
   
   Consumer groups, acknowledgements, pending messages.
7. Production Architecture
   
   Redis + Node.js + MongoDB + Kafka + Docker.

My suggestion: Start with Redis Cluster + Docker Compose and build a working 3-master, 3-replica cluster. This will teach you actual sharding, replication, and failover instead of just connecting three Redis ports.

I can build that complete project step by step using Node.js, TypeScript, ioredis and Docker Compose.