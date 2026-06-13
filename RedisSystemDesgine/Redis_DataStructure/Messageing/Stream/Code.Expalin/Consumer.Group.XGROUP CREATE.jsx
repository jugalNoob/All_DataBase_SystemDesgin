| Feature              | XREAD              | XREADGROUP      |
| -------------------- | ------------------ | --------------- |
| Single consumer      | ✅                  | ✅               |
| Multiple consumers   | ⚠️ Duplicate reads | ✅ Load balanced |
| Consumer tracking    | ❌                  | ✅               |
| Pending messages     | ❌                  | ✅               |
| ACK support          | ❌                  | ✅               |
| Retry failed jobs    | ❌                  | ✅               |
| Production job queue | ❌                  | ✅               |



Real Node.js Example

Create group once:

await redis.xGroupCreate(
  'emailStream',
  'emailWorkers',
  '$',
  { MKSTREAM: true }
);

Worker 1:

await redis.xReadGroup(
  'emailWorkers',
  'worker1',
  [{ key: 'emailStream', id: '>' }]
);

Worker 2:

await redis.xReadGroup(
  'emailWorkers',
  'worker2',
  [{ key: 'emailStream', id: '>' }]
);

Worker 3:

await redis.xReadGroup(
  'emailWorkers',
  'worker3',
  [{ key: 'emailStream', id: '>' }]
);

Redis automatically balances jobs.




Excellent question 👍

You're thinking:

"I already have a consumer using XREAD. Why do I need XGROUP CREATE?"

The answer is:

Without Consumer Group (XREAD)

Suppose you have 3 workers:

Worker1
Worker2
Worker3

All use:

await redis.xRead(...)

Stream:

Order1
Order2
Order3
Problem

Each worker reads all messages.

Worker1 -> Order1 Order2 Order3
Worker2 -> Order1 Order2 Order3
Worker3 -> Order1 Order2 Order3

This is called fan-out or broadcast-like reading.

Not good for job processing.

With Consumer Group

Create a group:

XGROUP CREATE orders orderWorkers $

Meaning:

orders      = stream
orderWorkers = group name

Now workers join the same group.

orderWorkers

   /   |   \
 W1   W2   W3
What Happens?

Stream:

Order1
Order2
Order3
Order4
Order5
Order6

Redis distributes work.

Worker1 -> Order1 Order4

Worker2 -> Order2 Order5

Worker3 -> Order3 Order6

Each message goes to one worker only.

Why Important?

Imagine sending emails.

Without group:

Worker1 sends email
Worker2 sends same email
Worker3 sends same email

Customer gets:

3 duplicate emails 😱

With group:

Worker1 -> Email1
Worker2 -> Email2
Worker3 -> Email3

Each email processed once.

✅ Correct behavior.