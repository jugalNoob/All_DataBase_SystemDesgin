Phantom Read in Database System Design
A Phantom Read happens when a transaction runs the same query twice and gets a different set of rows because another transaction inserts or deletes rows that match the query condition.

The important difference: a non-repeatable read changes the value of an existing row, while a phantom read changes which rows appear in the query result.
1. Simple example: Bank accounts
Suppose you want to find all accounts with a balance greater than ₹1,000.

Initially, the database contains:
Account	Balance
Jugal	₹2,000
Rahul	₹1,500

Transaction A — First query
SELECT *
FROM accounts
WHERE balance > 1000;


Result: 2 rows — Jugal and Rahul.
Transaction B — Insert a new account
INSERT INTO accounts (name, balance)
VALUES ('Aman', 3000);

COMMIT;


Transaction A — Runs the same query again
SELECT *
FROM accounts
WHERE balance > 1000;


Now the result contains 3 rows — Jugal, Rahul, and Aman.
First query
2 rows

Jugal — ₹2,000

Rahul — ₹1,500

Another transaction inserts Aman

Second query
3 rows

Jugal — ₹2,000

Rahul — ₹1,500

Aman — ₹3,000 (new row)

The new matching row is the “phantom.”

2. How does it happen?
Transaction A              Transaction B
-------------              -------------
BEGIN
SELECT balance > 1000
Result: 2 rows

                           INSERT Aman, ₹3000
                           COMMIT

SELECT balance > 1000
Result: 3 rows

COMMIT


The same query returns a different set of rows because the database now has another row matching the condition.
3. How do you prevent phantom reads?
Use an appropriate transaction isolation level.
Isolation level	Phantom reads
Read Uncommitted	Possible
Read Committed	Possible
Repeatable Read	Depends on database implementation and isolation semantics
Serializable	Prevented

For example, PostgreSQL can use SERIALIZABLE isolation:
BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;

SELECT *
FROM accounts
WHERE balance > 1000;

-- Perform related business logic here.

COMMIT;


PostgreSQL uses serializable snapshot isolation to prevent serialization anomalies. Concurrent transactions may need to be retried if one fails with a serialization error.

In MySQL InnoDB, REPEATABLE READ uses next-key locking for relevant locking reads, which can prevent phantom inserts in those cases. The exact protection depends on the query and locking behavior.
4. Phantom Read vs Non-Repeatable Read
Non-repeatable read	Phantom read
An existing row's values change between reads.	The set of matching rows changes between reads.
Example: Jugal's balance changes from ₹2,000 to ₹3,000.	Example: Aman is newly added to the query results.
Focuses on a row's changing data.	Focuses on rows entering or leaving a query result.

Interview answer: "A phantom read occurs when a transaction repeats a query and gets a different set of rows because another transaction inserts or deletes rows that match the query predicate. Serializable isolation can prevent this anomaly, though the implementation depends on the database."