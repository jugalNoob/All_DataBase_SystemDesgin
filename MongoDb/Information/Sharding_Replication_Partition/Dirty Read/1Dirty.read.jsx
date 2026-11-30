Dirty Read in Database System Design
A Dirty Read happens when one transaction reads data that another transaction has changed but not yet committed.

If the other transaction rolls back, the first transaction has read data that was never permanently saved.
1. Simple example: Bank account
Suppose Jugal has ₹1,000 in his bank account.

Two transactions run at the same time.
Transaction A — Withdraw money
Changes the balance but has not committed.
Balance: ₹1,000 → ₹500


Transaction B — Check balance
Reads Transaction A's uncommitted change.
Reads balance: ₹500


Transaction A — Rollback
Actual balance returns to ₹1,000

Problem: Transaction B read ₹500, but that balance was never committed.

2. How does it happen?
Here is the sequence:
Time    Transaction A          Transaction B
----    --------------         --------------
1       BEGIN
2       UPDATE balance = 500
3                              BEGIN
4                              READ balance = 500
5       ROLLBACK
6                              Uses the value 500


Transaction B has read dirty data because Transaction A later rolls back.
3. How do you prevent a dirty read?
The answer depends on your database and its isolation levels.
Isolation level	Dirty reads allowed?
Read Uncommitted	Potentially yes
Read Committed	No
Repeatable Read	No
Serializable	No

For example, in PostgreSQL:
BEGIN;

SET TRANSACTION ISOLATION LEVEL READ COMMITTED;

SELECT balance
FROM accounts
WHERE user_id = 1;

COMMIT;


PostgreSQL's READ COMMITTED isolation prevents dirty reads. It reads committed data, even if another transaction has an uncommitted update.

In MySQL InnoDB, READ COMMITTED and the default REPEATABLE READ also prevent dirty reads. Database behavior matters, so don't assume every database implements every isolation level identically.
4. What about Node.js and MongoDB?
MongoDB uses atomic document writes, and its transaction and read-concern behavior differs from SQL databases.
- Single-document operations are atomic.
- Multi-document transactions are available when you need related changes to succeed or fail together.
- Transaction isolation and read guarantees depend on the transaction, read concern, and deployment configuration.
You should not directly apply SQL isolation-level examples to MongoDB.
5. Dirty Read vs Non-Repeatable Read
Problem	Meaning
Dirty read	Reads data another transaction has not committed
Non-repeatable read	Reads the same row twice and gets different committed values
Phantom read	Repeats a query and gets a different set of rows

Interview answer: "A dirty read occurs when one transaction reads uncommitted changes made by another transaction. If the other transaction rolls back, the first transaction has read invalid data. It can be prevented by using an isolation level such as Read Committed or stronger, depending on the database."