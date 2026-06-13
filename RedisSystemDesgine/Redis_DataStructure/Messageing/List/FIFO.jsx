| Producer | Consumer | Result |
| -------- | -------- | ------ |
| `RPUSH`  | `LPOP`   | FIFO ✅ |
| `LPUSH`  | `RPOP`   | FIFO ✅ |



Pattern 1: RPUSH + LPOP (Most Common)

Producer:

RPUSH jobs A
RPUSH jobs B
RPUSH jobs C

Redis:

Left             Right
[A] [B] [C]
 ^
LPOP

Consumer:

LPOP jobs

Output:

A

Next:

B

Next:

C

Order:

Added:     A -> B -> C
Processed: A -> B -> C

✅ FIFO

Pattern 2: LPUSH + RPOP

Producer:

LPUSH jobs A
LPUSH jobs B
LPUSH jobs C

Redis:

Left             Right
[C] [B] [A]
                ^
              RPOP

Consumer:

RPOP jobs

Output:

A

Next:

B

Next:

C

Order:

Added:     A -> B -> C
Processed: A -> B -> C

✅ FIFO

Why RPUSH + LPOP Is More Popular

It feels natural:

Producer ---> [Queue] ---> Worker

RPUSH               LPOP
New jobs enter from right
Jobs leave from left

ASCII flow:

Producer
   |
 RPUSH
   |
   v

[A] [B] [C]

   ^
 LPOP
   |
Worker
Your Email Queue Example

Producer:

await redis.rPush(
  'emailQueue',
  JSON.stringify({
    email: 'user@gmail.com'
  })
);

Queue:

[
  {"email":"user@gmail.com"}
]

Worker:

const job = await redis.lPop('emailQueue');

Worker gets:

{"email":"user@gmail.com"}

Then:

const data = JSON.parse(job);

console.log(data.email);

Output:

user@gmail.com

Since the first job inserted is the first job removed, this is:

FIFO
=
First In First Out

which is exactly how most job queues work.