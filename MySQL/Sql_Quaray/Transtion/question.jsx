PostgreSQL Transactions Interview Questions & Answers
1️⃣ What is a Transaction in PostgreSQL?

A transaction is a group of SQL queries executed as one unit.

If all queries succeed → COMMIT
If any query fails → ROLLBACK

Purpose:

Maintain data consistency and safety
2️⃣ What is BEGIN in PostgreSQL?
BEGIN;

Starts a transaction.

Changes are temporary until COMMIT.

3️⃣ What is COMMIT?
COMMIT;

Permanently saves all transaction changes.

4️⃣ What is ROLLBACK?
ROLLBACK;

Undo all changes inside transaction.

Database returns to previous state.

5️⃣ Why are Transactions Important?

Transactions prevent partial data saving.

Example:

Money deducted from account A
but not added to account B

Transaction ensures:

Either both happen
OR neither happen
6️⃣ What is ACID?

ACID are properties of transactions.

Property	


| Property    | Meaning                  |
| ----------- | ------------------------ |
| Atomicity   | All or nothing           |
| Consistency | Valid data state         |
| Isolation   | Transactions independent |
| Durability  | Data permanently saved   |



7️⃣ Explain Atomicity

Atomicity means:

All queries succeed OR all fail

No partial updates.

8️⃣ Explain Consistency

Database rules remain valid after transaction.

Example:

Balance should never become negative
9️⃣ Explain Isolation

Multiple users can run transactions safely without conflict.

🔟 Explain Durability

After COMMIT, data remains saved even if server crashes.

1️⃣1️⃣ Basic Transaction Syntax
BEGIN;

INSERT INTO users(name)
VALUES('Ram');

COMMIT;
1️⃣2️⃣ Transaction With Rollback Example
BEGIN;

INSERT INTO users(name)
VALUES('Ram');

ROLLBACK;

Result:

Data not saved
1️⃣3️⃣ Why Use Transactions in Node.js?

To safely execute multiple related queries.

Used in:

✅ Banking
✅ Orders
✅ Wallet systems
✅ Inventory
✅ Payment systems

1️⃣4️⃣ Why Use client Instead of pool.query()?

Transaction must use SAME database connection.

Correct:

const client = await pool.connect();

Wrong for transactions:

pool.query(...)

because pool may use different connections.

1️⃣5️⃣ Transaction Example in Node.js
const client = await pool.connect();

try {

  await client.query('BEGIN');

  await client.query(
    'INSERT INTO users(name) VALUES($1)',
    ['Ram']
  );

  await client.query('COMMIT');

} catch (err) {

  await client.query('ROLLBACK');

} finally {

  client.release();
}
1️⃣6️⃣ What Happens If COMMIT Is Not Called?

Changes are not permanently saved.

Transaction may auto-rollback when connection closes.

1️⃣7️⃣ What Happens If Error Occurs Inside Transaction?

Use:

ROLLBACK;

to undo all changes.

1️⃣8️⃣ Difference Between COMMIT and ROLLBACK


| COMMIT       | ROLLBACK     |
| ------------ | ------------ |
| Save changes | Undo changes |
| Permanent    | Revert       |
| Success case | Error case   |



1️⃣9️⃣ What is Isolation Level?

Controls how transactions interact.

| Level            | Description        |
| ---------------- | ------------------ |
| Read Uncommitted | Lowest safety      |
| Read Committed   | PostgreSQL default |
| Repeatable Read  | Stable reads       |
| Serializable     | Highest safety     |
2️⃣0️⃣ What is PostgreSQL Default Isolation Level?
READ COMMITTED
2️⃣1️⃣ What is Dirty Read?

Reading uncommitted data from another transaction.

PostgreSQL prevents this by default.

2️⃣2️⃣ What is Deadlock?

Two transactions waiting on each other forever.

Example:

Transaction A locks row 1
Transaction B locks row 2

A waits for row 2
B waits for row 1

PostgreSQL automatically kills one transaction.

2️⃣3️⃣ What is SAVEPOINT?

Creates checkpoint inside transaction.

SAVEPOINT sp1;

Can rollback partially.

2️⃣4️⃣ SAVEPOINT Example
BEGIN;

INSERT INTO users(name)
VALUES('Ram');

SAVEPOINT sp1;

INSERT INTO users(name)
VALUES(NULL);

ROLLBACK TO sp1;

COMMIT;

First insert saved.

Second insert undone.

2️⃣5️⃣ Real-World Use Cases of Transactions
System	Why Transaction Needed
Banking	Money transfer
E-commerce	Order + payment
Wallet	Balance consistency
Inventory	Prevent overselling
Kafka Consumer	Offset + DB sync
Distributed Systems	Data consistency
2️⃣6️⃣ What is Two-Phase Commit?

Distributed transaction mechanism across multiple systems/databases.

Used in microservices and distributed systems.

2️⃣7️⃣ Why Are Transactions Slower?

Because database must maintain:

✅ Locks
✅ Rollback logs
✅ Consistency
✅ Isolation safety

2️⃣8️⃣ Best Practices for Transactions

✅ Keep transactions short
✅ Avoid long locks
✅ Always handle rollback
✅ Release client in finally
✅ Use indexes properly
✅ Avoid network calls inside transaction

2️⃣9️⃣ Common Mistake in Transactions

Wrong:

await pool.query('BEGIN');
await pool.query('INSERT...');
await pool.query('COMMIT');

Problem:

Queries may use different connections

Correct:

const client = await pool.connect();
3️⃣0️⃣ Easy Memory Trick
BEGIN   → Start
COMMIT  → Save
ROLLBACK → Undo