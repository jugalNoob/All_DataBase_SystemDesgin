One-line definition

VACUUM is a PostgreSQL command that removes dead rows created by updates and deletes, freeing space for reuse and helping keep database performance healthy.

VACUUM is a feature in PostgreSQL that cleans up unused space in the database.

Why is VACUUM needed?

PostgreSQL uses MVCC (Multi-Version Concurrency Control).

When you update or delete a row, PostgreSQL doesn't immediately remove the old row. Instead, it creates a new version.

Example

Initial table:

users
-----------------
id | name
1  | Amit

Now update:

UPDATE users
SET name = 'Jugal'
WHERE id = 1;

Internally, PostgreSQL stores:

Old Row (Dead)
--------------
1 | Amit

New Row (Live)
--------------
1 | Jugal

The old row is called a dead tuple.

What does VACUUM do?

It removes these dead rows and frees the space.

Before VACUUM

Live Row
---------
1 | Jugal

Dead Row
---------
1 | Amit

Run:

VACUUM users;

After:

Live Row
---------
1 | Jugal

The dead row is cleaned up.

Data Flow
INSERT
   │
UPDATE
   │
Old row becomes dead
   │
VACUUM
   │
Dead row removed
   │
Free space available
Types of VACUUM
1. Normal VACUUM
VACUUM users;
Removes dead rows.
Database stays online.
Doesn't shrink the physical file size immediately.
2. VACUUM FULL
VACUUM FULL users;
Removes dead rows.
Shrinks the database file.
Requires an exclusive lock on the table while it runs.
Simple analogy

Imagine a classroom.

Before:

Seat 1 → Amit
Seat 2 → Jugal

Amit leaves.

Seat 1 → Empty
Seat 2 → Jugal

The empty seat is wasted space.

VACUUM cleans up and makes that space available for new students.