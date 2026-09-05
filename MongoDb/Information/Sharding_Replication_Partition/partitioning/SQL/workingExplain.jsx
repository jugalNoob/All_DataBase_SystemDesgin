1. Without Partitioning

There is only one table.

                Application
                     │
                     │
     INSERT INTO users ('Jugal')
                     │
                     ▼
                users Table
      ┌────────────────────────────┐
      │ id │ name                  │
      ├────────────────────────────┤
      │ 1  │ Amit                  │
      │ 2  │ Deepak                │
      │ 3  │ Jugal                 │
      │ 4  │ Mohit                 │
      │ 5  │ Rohan                 │
      │ 6  │ Zoya                  │
      └────────────────────────────┘
Data Flow
Application
     │
     ▼
users table
     │
     ▼
All rows stored in one place

When you search:

SELECT * FROM users WHERE name='Jugal';

The database searches inside the same table.

users
 ├── Amit
 ├── Deepak
 ├── Jugal   ✅ Found
 ├── Mohit
 ├── Rohan
 └── Zoya
2. With Partitioning

The application still sees one logical table, but PostgreSQL stores data in different partitions.

                Application
                     │
                     │
     INSERT INTO users ('Jugal')
                     │
                     ▼
          Logical Table (users)
                     │
         First Letter = J
                     │
                     ▼
        ┌──────────┬──────────┬──────────┐
        │          │          │
        ▼          ▼          ▼
   users_A_H   users_I_P   users_Q_Z
Actual Stored Data
users_A_H
----------------
Amit
Deepak
users_I_P
----------------
Jugal
Mohit
users_Q_Z
----------------
Rohan
Zoya
Insert Data Flow

When you insert:

INSERT INTO users(name)
VALUES ('Jugal');

PostgreSQL does this internally:

Application
      │
      ▼
Logical users table
      │
LEFT(name,1)
      │
      ▼
First Letter = J
      │
      ▼
users_I_P
      │
      ▼
Row Stored
Search Data Flow
SELECT * FROM users
WHERE name='Jugal';
Application
      │
      ▼
Logical users table
      │
LEFT(name,1)
      │
      ▼
J belongs to users_I_P
      │
      ▼
Search only users_I_P
      │
      ▼
Jugal Found

It does not search users_A_H or users_Q_Z.

Final Comparison
Without Partitioning

Application
     │
     ▼
users Table
     │
     ├── Amit
     ├── Deepak
     ├── Jugal
     ├── Mohit
     ├── Rohan
     └── Zoya
With Partitioning

Application
     │
     ▼
Logical users Table
     │
     ├─────────────┬─────────────┬─────────────┐
     ▼             ▼             ▼
 users_A_H     users_I_P     users_Q_Z
 Amit          Jugal         Rohan
 Deepak        Mohit         Zoya
Easy way to remember
Without partitioning: All rows are stored in one physical table.
With partitioning: Your application still uses one logical table, but the database automatically stores rows in different physical partitions based on the partition key (such as the first letter of the name).