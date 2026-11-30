import Redis from "ioredis";

import Redis from "ioredis";

const redis = new Redis.Cluster([
  {
    host: "redis-master-1",
    port: 6379
  },
  {
    host: "redis-master-2",
    port: 6379
  },
  {
    host: "redis-master-3",
    port: 6379
  }
]);


const rediss = new Redis.Cluster([
  {
    host: "127.0.0.1",
    port: 7001
  },
  {
    host: "127.0.0.1",
    port: 7002
  },
  {
    host: "127.0.0.1",
    port: 7003
  }
]);

redis.on("connect", () => {
  console.log("✅ Redis Cluster connected");
});

redis.on("error", (err) => {
  console.error("❌ Redis Cluster Error:", err);
});

export default redis;


