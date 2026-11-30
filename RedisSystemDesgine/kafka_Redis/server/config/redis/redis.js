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