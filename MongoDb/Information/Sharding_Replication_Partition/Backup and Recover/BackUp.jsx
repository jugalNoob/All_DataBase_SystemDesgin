Backups solve a different problem than replication. They let you go back in time to recover data.

Problem 1: Accidental deletion

You have:

users
------------
Amit
Jugal
Rohan

A developer accidentally runs:

DELETE FROM users;

Now:

users
------------
(No data)

If you have a backup from last night:

Backup (Yesterday)
------------
Amit
Jugal
Rohan

You can restore the backup and recover the data.

Problem 2: Database corruption

Suppose a software bug corrupts your data.

Before
-------
Jugal
Amit
Rohan

After the bug:

?????
#####
NULL

A backup lets you restore the database to a healthy state.

Problem 3: Ransomware or hacking

An attacker deletes or encrypts your database.

Database
---------
Encrypted ❌

If you have an offline backup:

Backup
---------
Original Data ✅

You can restore the original data.

Data Flow
Every Day
    │
    ▼
Database
    │
    ├──► Backup 1 (Monday)
    ├──► Backup 2 (Tuesday)
    ├──► Backup 3 (Wednesday)
    └──► Backup 4 (Thursday)

If something goes wrong on Friday:

Database
   │
   ▼
Data Lost ❌
   │
Restore Thursday Backup
   │
   ▼
Database Restored ✅
Replication vs Backup
Replication
Primary
   │
   └────► Replica
Protects against server failure.
If data is deleted on the primary, it is also deleted on the replica.
Backup
Monday  → Backup
Tuesday → Backup
Wednesday → Backup
Protects against human mistakes, bugs, corruption, ransomware, and lets you recover older versions of your data.
Simple analogy

Imagine you're writing a document.

Replication = The document is open on two laptops. If one laptop breaks, you still have the other.
Backup = Every evening, you save a copy named:
project_Monday.docx
project_Tuesday.docx
project_Wednesday.docx

If you accidentally delete half the document on Thursday, both laptops will show the deleted version. But you can restore the Wednesday backup and get your work back.

That's why production databases almost always use both replication and backups.