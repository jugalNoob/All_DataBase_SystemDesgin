Recovery means putting the data back into the database from a backup.

Step 1: Database before problem
Database
----------------
Amit
Jugal
Rohan

A backup is created:

Backup File
----------------
Amit
Jugal
Rohan
Step 2: Something goes wrong

A developer accidentally runs:

DELETE FROM users;

Now the database is empty.

Database
----------------
(No data)
Step 3: Recover (Restore)

The database administrator restores the backup.

Backup File
----------------
Amit
Jugal
Rohan
        │
        │ Restore
        ▼
Database
----------------
Amit
Jugal
Rohan

The data is copied from the backup back into the database.

Real-world flow
            1. Create Backup
Database ─────────────► Backup Storage
   │                         │
   │                         │
   │                   Safe Copy
   │
   ▼
2. Data Lost
   │
   ▼
3. Restore Backup
Backup Storage ───────────► Database
Example with PostgreSQL

Create a backup:

pg_dump mydb > backup.sql

Restore it later:

psql mydb < backup.sql
Example with MongoDB

Create a backup:

mongodump --db=mydb

Restore it:

mongorestore --db=mydb dump/mydb
Simple analogy

Think of your phone.

You back up your photos to the cloud.
Your phone is lost.
You buy a new phone.
You restore the cloud backup.
Old Phone
     │
     ▼
Cloud Backup
     │
     ▼
New Phone

Your photos come back.

A database works the same way:

Backup = Save a copy of the data.
Recovery (Restore) = Copy that saved data back into the database when needed.