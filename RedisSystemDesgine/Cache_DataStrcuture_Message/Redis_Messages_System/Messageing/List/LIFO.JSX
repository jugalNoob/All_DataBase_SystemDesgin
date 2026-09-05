| Command | Meaning          |
| ------- | ---------------- |
| RPUSH   | Insert at end    |
| RPOP    | Remove last item |



you are not creating a FIFO queue.

You are creating a Stack (LIFO - Last In First Out).

Step-by-Step
Add Jobs
await redis.rPush('jobs', 'A');
await redis.rPush('jobs', 'B');
await redis.rPush('jobs', 'C');

Redis:

Left                Right
[A] [B] [C]
Remove Job
const job = await redis.rPop('jobs');
console.log(job);

Output:

C

Redis:

[A] [B]
Remove Again
const job = await redis.rPop('jobs');

Output:

B

Redis:

[A]
Remove Again
const job = await redis.rPop('jobs');

Output:

A

Redis:

[]
Flow
RPUSH A
RPUSH B
RPUSH C

List:
[A] [B] [C]

RPOP
  |
  v
Returns C

RPOP
  |
  v
Returns B

RPOP
  |
  v
Returns A

Order:

Added:    A -> B -> C
Processed: C -> B -> A

This is LIFO (Last In First Out).