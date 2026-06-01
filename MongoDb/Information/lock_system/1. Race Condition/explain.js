1. Race Condition
What is it?

A race condition happens when multiple requests try to read or update the same data at the same time.

Example

Account Balance = ₹1000

Two requests arrive simultaneously:

Request A: Withdraw ₹500
Request B: Withdraw ₹700

Both read:

Balance = ₹1000

Then:

A writes 500
B writes 300

Data becomes incorrect.

Problem Solved?

Nothing. This is the problem itself.

Why Important?

Without understanding race conditions, you cannot understand locks, transactions, or consistency.