1️⃣ What is Redlock?


Redlock is a distributed lock algorithm built for multiple Redis instances.

Guarantees safety across servers, even if some Redis nodes fail.

You need 3–5 Redis nodes to make it reliable.

A client must acquire a lock on majority of nodes to proceed.



... Use case: Prevent multiple servers from refreshing the same cache

 key at the same time (hot key / cache breakdown problem).





 2️⃣ Install Redlock
npm install redlock ioredis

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
