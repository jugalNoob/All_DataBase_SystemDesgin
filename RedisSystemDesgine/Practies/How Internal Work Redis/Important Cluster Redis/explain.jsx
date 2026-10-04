3️⃣ Setup Redis Clients & Redlock
import IORedis from "ioredis";
import Redlock from "redlock";

// Create multiple Redis connections (for example 3 nodes)
const redis1 = new IORedis({ host: "127.0.0.1", port: 6379 });
const redis2 = new IORedis({ host: "127.0.0.1", port: 6380 });
const redis3 = new IORedis({ host: "127.0.0.1", port: 6381 });

// Create Redlock instance
const redlock = new Redlock(
  [redis1, redis2, redis3],
  {
    driftFactor: 0.01,       // clock drift factor
    retryCount: 5,           // number of retry attempts
    retryDelay: 200,         // 200ms between retries
    retryJitter: 100         // randomize retry delay
  }
);
