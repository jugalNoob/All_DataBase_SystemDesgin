Correct. A plain Redis List queue (RPUSH + LPOP) has a limitation.

Example

Queue:

[A] [B] [C]

Worker:

const job = await redis.lPop('jobs');

Redis returns:

A

and immediately removes it from the queue.

Queue becomes:

[B] [C]
Problem

Suppose the worker crashes:

const job = await redis.lPop('jobs');

// Server crashes here ❌

// process job

Job A is already removed from Redis.

Result:

Job A is lost.

No retry.




| Feature               | Redis List (`RPUSH` + `LPOP`) |
| --------------------- | ----------------------------- |
| Store jobs            | ✅ Yes                         |
| FIFO queue            | ✅ Yes                         |
| Retry failed jobs     | ❌ No                          |
| Job status            | ❌ No                          |
| Delayed jobs          | ❌ No                          |
| Dead letter queue     | ❌ No                          |
| Worker crash recovery | ❌ No                          |



How Production Systems Solve This
Option 1: Redis Lists with BRPOPLPUSH / reliable patterns

Move job from:

Pending Queue
    ↓
Processing Queue

Only delete after success.

Option 2: Use BullMQ (most common in Node.js)

BullMQ stores:

Waiting
Active
Completed
Failed
Delayed

If worker crashes:

Job returns to queue

Retry can happen automatically.

Example:

await queue.add(
  'sendEmail',
  { email: 'user@gmail.com' },
  {
    attempts: 3
  }
);

If email sending fails:

Retry 1
Retry 2
Retry 3
Redis Pub/Sub vs Redis List vs BullMQ