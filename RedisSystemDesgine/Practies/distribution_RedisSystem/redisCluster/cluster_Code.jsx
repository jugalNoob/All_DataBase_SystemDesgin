4. Node.js Redis Cluster code

Install:

npm install ioredis

Then:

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

Now:

await redis.set(
  "user:101",
  JSON.stringify({
    name: "Jugal"
  })
);

Redis Cluster calculates the hash slot:

"user:101"
     |
     v
hash
     |
     v
slot
     |
     v
Node A

Another key:

await redis.set(
  "user:500",
  JSON.stringify({
    name: "Rahul"
  })
);

Could go:

"user:500"
     |
     v
hash slot
     |
     v
Node B

Your Node.js application doesn't need to manually choose Node A/B/C.