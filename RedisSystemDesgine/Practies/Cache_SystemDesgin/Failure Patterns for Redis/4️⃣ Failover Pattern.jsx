4️⃣ Failover Pattern

Purpose: Switch to a backup Redis node or cluster if primary fails.

Node.js with ioredis supports sentinel or cluster for automatic failover:

const redisCluster = new IORedis.Cluster([
  { host: "redis-node-1", port: 6379 },
  { host: "redis-node-2", port: 6379 },
  { host: "redis-node-3", port: 6379 },
]);

// If one node fails, cluster automatically routes requests to other nodes
const data = await redisCluster.get("student:123");


✅ Benefit: No single point of failure.