One-line definition

Simple definition

MVCC = Keep multiple versions of a row instead of immediately replacing the old one.

Without MVCC ❌

Suppose two users access the same row.

User A          Database          User B
  │                 │               │
UPDATE name         │               │
  │──────────────►  │               │
                    │               │
                    │     SELECT    │
                    │ ◄─────────────│
                    │
      User B waits ❌

User B has to wait until User A finishes.


:: :: 

With MVCC ✅
User A          Database          User B
  │                 │               │
UPDATE name         │               │
  │──────────────►  │               │
                    │               │
                    │     SELECT    │
                    │ ◄─────────────│
                    │
User B reads old version ✅

User B doesn't wait.

Example

Initial data:

users
---------------
id | name
1  | Amit

User A runs:

UPDATE users
SET name = 'Jugal'
WHERE id = 1;

Internally PostgreSQL keeps:

Old Version
------------
1 | Amit

New Version
------------
1 | Jugal
User A sees Jugal.
Other users who started earlier still see Amit until the update is committed and their transaction rules allow them to see the new version.
After some time

The old version is no longer needed.

Old Version
------------
1 | Amit   ❌ Dead Row

New Version
------------
1 | Jugal   ✅ Live Row

Later, VACUUM removes the dead row.

::: ::: 

Data Flow
Application
      │
      ▼
UPDATE name='Jugal'
      │
      ▼
Create New Version
      │
      ├── Old Version (Amit)
      └── New Version (Jugal)
               │
               ▼
         VACUUM removes old version later
Why MVCC is useful
✅ Readers don't block writers.
✅ Writers don't block readers (in most cases).
✅ Better performance with many users.
✅ Maintains transaction consistency.

::: 

Easy analogy

Imagine a document.

Without MVCC:

Original File
      │
Editing...
      │
Nobody else can read it ❌

With MVCC:

Original Copy
      │
Editor creates a new copy
      │
Readers continue reading the old copy ✅
      │
Editing finishes
      ▼
New copy becomes the current version
Relationship between MVCC and VACUUM
UPDATE
   │
   ▼
MVCC creates a new row version
   │
   ▼
Old version becomes a dead row
   │
   ▼
VACUUM removes the dead row
One-line definition

MVCC (Multi-Version Concurrency Control) lets PostgreSQL keep multiple versions of a row so that readers and writers can work at the same time without unnecessary blocking.




:: :::
MVCC (Multi-Version Concurrency Control) lets PostgreSQL keep multiple versions of a row so that readers and writers can work at the same time without unnecessary blocking.

Why MVCC is useful
✅ Readers don't block writers.
✅ Writers don't block readers (in most cases).
✅ Better performance with many users.
✅ Maintains transaction consistency.
Easy analogy

Imagine a document.

Without MVCC:

Original File
      │
Editing...
      │
Nobody else can read it ❌

With MVCC:

Original Copy
      │
Editor creates a new copy
      │
Readers continue reading the old copy ✅
      │
Editing finishes
      ▼
New copy becomes the current version
Relationship between MVCC and VACUUM
UPDATE
   │
   ▼
MVCC creates a new row version
   │
   ▼
Old version becomes a dead row
   │
   ▼
VACUUM removes the dead row