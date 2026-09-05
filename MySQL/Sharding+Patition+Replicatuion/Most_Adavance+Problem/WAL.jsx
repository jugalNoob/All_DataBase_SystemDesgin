WAL (Write-Ahead Log) is one of the most important concepts in SQL databases like PostgreSQL.

Simple definition

WAL = First write the change to a log file, then write it to the database.

This protects your data if the database crashes.

Without WAL ❌

Imagine you update a user's balance.

UPDATE accounts
SET balance = 5000
WHERE id = 1;

Flow:

Application
     │
     ▼
Database
     │
     ▼
💥 Server crashes

If the crash happens while writing, the data may become corrupted or the update may be lost.


:: 2 :: 

With WAL ✅

Flow:

Application
      │
      ▼
Write to WAL (Log File)
      │
      ▼
Write to Database


Step-by-step


Application sends an update.
UPDATE accounts
SET balance = 5000
WHERE id = 1;

2.
PostgreSQL writes the change to the WAL file.
WAL
----------------------------
UPDATE account 1
Old Balance = 2000
New Balance = 5000

3. 
After the WAL is safely stored, PostgreSQL updates the actual table.
accounts
-------------------
id | balance
1  | 5000




What if the server crashes?

Suppose it crashes after writing to the WAL but before updating the table.

Application
      │
      ▼
WAL Written ✅
      │
      ▼
💥 Crash

When PostgreSQL starts again:

Read WAL
    │
    ▼
Replay Missing Changes
    │
    ▼
Database Recovered ✅

The database reads the WAL and finishes the update automatically.