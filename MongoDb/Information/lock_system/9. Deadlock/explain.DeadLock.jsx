8. Deadlock (Easy English)

A deadlock happens when:

Two or more processes are waiting for each other forever, so nothing moves forward.

Simple Real Life Example

Imagine 2 locks:

Lock A → Account 1
Lock B → Account 2
Step 1

User A:

Locks Account 1

User B:

Locks Account 2
Step 2 (Problem Starts)

User A now needs Account 2:

A → waiting for B

User B needs Account 1:

B → waiting for A
Final State
A waiting for B
B waiting for A

Nobody can move → Deadlock

Simple Definition
Deadlock = Circular waiting (A waits for B, B waits for A)
Real Backend Example

Bank transfer:

User A → Transfer money to B
User B → Transfer money to A

System locks:

A locks Account A
B locks Account B

Now:

A wants B (wait)
B wants A (wait)

Deadlock happens.