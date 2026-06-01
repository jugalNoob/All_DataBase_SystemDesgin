In Databases

You usually don't create your own lock variable.

The database handles locking.

Example in SQL:

BEGIN;

SELECT *
FROM accounts
WHERE id = 1
FOR UPDATE;

UPDATE accounts
SET balance = balance - 500
WHERE id = 1;

COMMIT;

FOR UPDATE locks the row.

Other transactions wait.