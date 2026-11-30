12. Retry Pending Messages

Create:

retry.js

First inspect pending messages.

import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

const STREAM = "user-stream";
const GROUP = "signup-group";
const CONSUMER = "worker-1";

async function retryPending() {

  const result = await redis.xpending(
    STREAM,
    GROUP,
    "-",
    "+",
    10
  );

  console.log(result);
}

retryPending();

Depending on your Redis/ioredis version, you may prefer the Redis command form:

const result = await redis.send_command(
  "XPENDING",
  [
    STREAM,
    GROUP,
    "-",
    "+",
    "10"
  ]
);

console.log(result);