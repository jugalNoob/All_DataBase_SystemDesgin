How to Prevent Deadlock
1. Lock Ordering (BEST METHOD)

Always lock in same order:

Account A first
Account B second

So no circular wait.

2. Timeout
Wait 5 seconds → if no lock → fail request
3. Retry Mechanism
If deadlock → retry after random delay
4. Deadlock Detection (DB handles it)

Databases like:

MySQL
PostgreSQL

can detect deadlocks and kill one transaction.