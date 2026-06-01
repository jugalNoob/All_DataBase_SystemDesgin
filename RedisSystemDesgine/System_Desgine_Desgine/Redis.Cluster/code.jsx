How to Use in Node.js

Install:

npm install ioredis

Connect:

import Redis from "ioredis";

const redis = new Redis.Cluster([
  {
    host: "127.0.0.1",
    port: 7000
  },
  {
    host: "127.0.0.1",
    port: 7001
  },
  {
    host: "127.0.0.1",
    port: 7002
  }
]);

Use normally:

await redis.set("user:1", "Jugal");

const data = await redis.get("user:1");

console.log(data);

Redis Cluster automatically decides which node stores the key.