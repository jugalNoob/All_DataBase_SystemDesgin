1. BEGIN

Starts a transaction.

BEGIN;

UPDATE users
SET balance = balance - 1000
WHERE id = 1;

Nothing is permanently saved yet.

2. COMMIT

Saves all changes permanently.

BEGIN;

UPDATE users
SET balance = balance - 1000
WHERE id = 1;

UPDATE users
SET balance = balance + 1000
WHERE id = 2;

COMMIT;

Result:

Account 1 loses ₹1000
Account 2 gains ₹1000
Changes are permanent
3. ROLLBACK

Cancels all changes since BEGIN.

BEGIN;

UPDATE users
SET balance = balance - 1000
WHERE id = 1;

ROLLBACK;

Result:

The deduction is undone.
The database returns to its previous state.
4. SAVEPOINT

Creates a checkpoint inside a transaction.

BEGIN;

UPDATE users
SET balance = balance - 1000
WHERE id = 1;

SAVEPOINT sp1;

UPDATE users
SET balance = balance + 1000
WHERE id = 2;
5. ROLLBACK TO SAVEPOINT

Undo only the changes after the savepoint.

ROLLBACK TO sp1;

Result:

The deduction from Account 1 remains.
The addition to Account 2 is undone.
6. RELEASE SAVEPOINT

Removes a savepoint.

RELEASE SAVEPOINT sp1;
Transaction Flow
BEGIN
   ↓
SQL Statement 1
   ↓
SQL Statement 2
   ↓
SAVEPOINT (optional)
   ↓
More SQL Statements
   ↓
ROLLBACK TO SAVEPOINT (optional)
   ↓
COMMIT

Or if something goes wrong:

BEGIN
   ↓
SQL Statement 1
   ↓
SQL Statement 2
   ↓
Error
   ↓
ROLLBACK