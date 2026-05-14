Race condition means:



👉 When two or more processes try to do something 
at the same time, and the final result depends 
on who finishes first.


🧠 Simple Meaning

Think:

Same data + same time + multiple actions = unpredictable result



👉 System becomes inconsistent / wrong


💡 Easy Real-Life Example

Two people using the same bank account:

Balance = 100

Person A withdraws 50
Person B withdraws 50

Both read balance at same time → 100

👉 Both withdraw → final becomes:

Balance = 50 ❌ (wrong)


Correct should be:

Balance = 0 ✅


👉 This is a race condition

💻 Simple Node.js Example
let count = 0;

function increment() {
  let temp = count;   // read
  temp = temp + 1;    // modify
  count = temp;       // write
}

// Simulate parallel calls
increment();
increment();

console.log(count); // ❌ may be 1 instead of 2


👉 Because both used old value

📊 Why it happens

Because operations are not atomic:

READ → MODIFY → WRITE


If two processes do this at same time → conflict

🚀 Where it happens in real systems
1. APIs (Very common)

Multiple users hit same endpoint

2. Databases

Concurrent updates without locking

Using PostgreSQL or MySQL

3. Distributed systems

Multiple servers processing same job

4. Caching systems

Using Redis without locks

🔥 How to Fix Race Condition
✅ 1. Locking

Only one process at a time

✅ 2. Atomic Operations

Database handles safely

UPDATE users SET balance = balance - 50 WHERE id=1;

✅ 3. Transactions

All or nothing

✅ 4. Queue system

Process one by one

✅ 5. Distributed lock (Redis)

Prevent duplicate processing

⚡ Visual Understanding
Process A → read(100)
Process B → read(100)

A writes 50
B writes 50

Final = 50 ❌

🎯 Interview One-Liner

A race condition occurs when multiple processes access and modify shared data concurrently, and the final outcome depends on the timing of their execution.

🧠 Easy Memory Trick

👉 “Race” = who finishes first
👉 Result = depends on timing
👉 That’s the bug

If you want next level: