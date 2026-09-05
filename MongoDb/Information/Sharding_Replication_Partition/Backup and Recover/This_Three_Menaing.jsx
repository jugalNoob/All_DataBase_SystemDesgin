Here's the easiest way to remember them.

1. Replication 🖥️🖥️

Meaning: Keep a live copy of your database on another server.

Primary Database  ─────► Replica Database

If the primary server crashes, the replica can continue serving users.

Solves: ✅ Server failure

Does NOT solve: ❌ Accidental data deletion

2. Backup 💾

Meaning: Save a copy of your database at a specific time.

Monday Backup
Tuesday Backup
Wednesday Backup

If data is deleted or corrupted later, you still have an older copy.

Solves: ✅ Data loss, accidental deletion, corruption, ransomware

3. Recovery (Restore) 🔄

Meaning: Put the backup data back into the database.

Backup
   │
   ▼
Restore
   │
   ▼
Database

Recovery is the process of using a backup to get your data back.

Example
Before
Database
---------
Amit
Jugal
Rohan
Backup Taken
Backup
---------
Amit
Jugal
Rohan
Accident
DELETE FROM users;

Database becomes:

Database
---------
Empty
Recovery
Backup
---------
Amit
Jugal
Rohan
      │
      ▼
Restore
      │
      ▼
Database
---------
Amit
Jugal
Rohan
One-line definitions
Replication = Copy data to another live server.
Backup = Save a copy of the data for later.
Recovery = Restore the saved backup into the database.
Easy analogy

Imagine you have a notebook.

Replication = Your friend writes everything you write at the same time.
Backup = Every night, you take a photocopy of your notebook.
Recovery = If your notebook is lost, you use the photocopy to create a new notebook.