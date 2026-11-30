Non-Repeatable Read in Database System Design
A non-repeatable read happens when one transaction reads the same row twice but gets different values because another transaction updated and committed that row between the two reads.
1. Simple example: Bank account
Suppose Jugal has ₹1,000 in his bank account.

Two transactions run at the same time.
Transaction A — Read balance
Executes the first query:
SELECT balance FROM accounts
WHERE user_id = 1;


Result: ₹1,000


Transaction B — Update balance
Changes the balance and commits:
UPDATE accounts
SET balance = 1500
WHERE user_id = 1;

COMMIT;


New balance: ₹1,500


Transaction A — Read again
Runs the same SELECT query again.
Result: ₹1,500
Same query, same transaction, different result!


This is a non-repeatable read because another transaction committed an update to the same row between the two reads.
2. How does it happen?
Time    Transaction A          Transaction B
----    --------------         --------------
1       BEGIN
2       READ balance = 1000
3                              BEGIN
4                              UPDATE balance = 1500
5                              COMMIT
6       READ balance = 1500
7       COMMIT


Transaction A reads the same row twice, but the value changes from ₹1,000 to ₹1,500.
3. How do you prevent it?
Use an appropriate transaction isolation level.
Isolation level	Non-repeatable reads
Read Uncommitted	Possible
Read Committed	Possible
Repeatable Read	Prevented in standard SQL isolation semantics
Serializable	Prevented

For example, in PostgreSQL:
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;

SELECT balance
FROM accounts
WHERE user_id = 1;

-- Another transaction may update and commit the balance.

SELECT balance
FROM accounts
WHERE user_id = 1;

COMMIT;


Under PostgreSQL's REPEATABLE READ, both reads within this transaction see the same snapshot, so the second query continues to see the original balance of ₹1,000.

Exact behavior depends on the database. For example, MySQL InnoDB's default REPEATABLE READ also provides consistent snapshots for ordinary reads.
4. Difference between dirty read and non-repeatable read
Dirty read	Non-repeatable read
Reads uncommitted data.	Reads committed data that changes between reads.
The other transaction might roll back.	The other transaction has committed an update.
Example: reads ₹500 before a withdrawal is rolled back.	Example: reads ₹1,000, then ₹1,500 after a committed update.

Interview answer: "A non-repeatable read occurs when a transaction reads the same row more than once and gets different committed values because another transaction updates that row between the reads. It can be prevented with an appropriate isolation level, such as Repeatable Read or Serializable.