`  1. DELETE → delete rows

DELETE FROM users
WHERE age = 22;

Deletes only rows matching the condition.

You can also delete all rows:

DELETE FROM users;

The table remains.

2. TRUNCATE → delete all rows


TRUNCATE TABLE users;

Deletes all rows from the table.

The table structure remains:

users table
    ↓
columns remain
    ↓
all rows removed

You cannot normally use WHERE with TRUNCATE.


3. DROP → delete the table itself
DROP TABLE users;

This removes the entire table, including:

rows
columns
indexes
table definition

After:

SELECT * FROM users;

you'll generally get an error because the users table no longer exists.

Easy way to remember
DELETE
   ↓
Delete rows
Keep table


TRUNCATE
   ↓
Delete ALL rows
Keep table structure


DROP
   ↓
Delete the ENTIRE table
Rows + structure


| Command    | Rows     | Table structure | `WHERE` |
| ---------- | -------- | --------------- | ------- |
| `DELETE`   | Some/all | ✅ Keep          | ✅ Yes   |
| `TRUNCATE` | All      | ✅ Keep          | ❌ No    |
| `DROP`     | All      | ❌ Delete        | ❌ No    |
