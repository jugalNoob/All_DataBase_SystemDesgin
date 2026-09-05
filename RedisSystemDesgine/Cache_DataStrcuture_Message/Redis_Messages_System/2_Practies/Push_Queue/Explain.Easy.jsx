Let's make it very simple.

Imagine a line of people.

A arrives first
B arrives second
C arrives third

FIFO means:

A leaves first
B leaves second
C leaves third
Redis List

Think of a list:

[A, B, C]

Left side ← A

Right side → C

Queue (FIFO)
Method 1
RPUSH queue A
RPUSH queue B
RPUSH queue C

List:

[A, B, C]

Now:

LPOP queue

Removes:

A

Then:

B

Then:

C

Order:

A → B → C

FIFO ✅

Method 2
LPUSH queue A
LPUSH queue B
LPUSH queue C

List becomes:

[C, B, A]

Now:

RPOP queue

Removes:

A

Then:

B

Then:

C

Order:

A → B → C

FIFO ✅

Easy Memory Trick
Queue (FIFO)

Push on one side, pop on the other side.

RPUSH + LPOP  ✅

LPUSH + RPOP  ✅
Stack (LIFO)

Push and pop on the same side.

LPUSH + LPOP  ✅

RPUSH + RPOP  ✅
Interview Shortcut

Most developers use:

RPUSH jobs data
LPOP jobs

So remember:

RPUSH -> add to end
LPOP  -> remove from front

Queue = FIFO

If you're preparing for interviews, just remembering RPUSH + LPOP = Queue (FIFO) is usually enough. The other combinations are good to know but are asked much less often.