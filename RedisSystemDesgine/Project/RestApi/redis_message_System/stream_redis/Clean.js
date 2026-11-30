13. Claim an old pending message

A common production approach is:

XAUTOCLAIM

This lets another consumer take ownership of a pending message after it has been idle long enough.

Example:

const result = await redis.xautoclaim(
  STREAM,
  GROUP,
  CONSUMER,
  10000,
  "0-0",
  "COUNT",
  10
);

console.log(result);

Meaning:

10000 ms

If a message has been pending for more than 10 seconds, another worker can claim it.

14. Example failure

Imagine:

worker-1
   |
   v
Message 100
   |
   X
worker crashes

Redis:

Pending:

100-0
worker-1
idle = 30 seconds

worker-2 starts:

worker-2
   |
   v
XAUTOCLAIM
   |
   v
100-0

Now:

worker-2
   |
   v
process 100
   |
   v
XACK

Message is successfully completed.