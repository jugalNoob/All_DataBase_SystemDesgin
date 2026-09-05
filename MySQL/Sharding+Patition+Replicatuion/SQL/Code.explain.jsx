Let's see how this works in PostgreSQL using LIST partitioning.

Step 1: Create the main (logical) table
CREATE TABLE users (
    id SERIAL,
    name VARCHAR(100)
) PARTITION BY LIST (LEFT(name, 1));

Explanation

users is the logical table.
LEFT(name, 1) means take the first letter of the name.
PostgreSQL will decide which partition to use based on that first letter.
Step 2: Create partitions
Partition A-H
CREATE TABLE users_a_h
PARTITION OF users
FOR VALUES IN ('A','B','C','D','E','F','G','H');
Partition I-P
CREATE TABLE users_i_p
PARTITION OF users
FOR VALUES IN ('I','J','K','L','M','N','O','P');
Partition Q-Z
CREATE TABLE users_q_z
PARTITION OF users
FOR VALUES IN ('Q','R','S','T','U','V','W','X','Y','Z');
Step 3: Insert data

Notice that you always insert into the logical table.

INSERT INTO users(name) VALUES
('Amit'),
('Deepak'),
('Jugal'),
('Mohit'),
('Rohan'),
('Zoya');

You never insert directly into users_a_h or users_i_p.

Step 4: What PostgreSQL does internally

When you run:

INSERT INTO users(name) VALUES ('Jugal');

PostgreSQL automatically thinks:

First letter = J
        │
        ▼
users_i_p

So the row is stored in:

users_i_p
-----------------
id   | name
-----------------
3    | Jugal
4    | Mohit
Step 5: Query
SELECT * FROM users
WHERE name = 'Jugal';
What happens internally
Application
      │
      ▼
SELECT * FROM users
WHERE name='Jugal'
      │
      ▼
Logical Table (users)
      │
First letter = J
      │
      ▼
users_i_p only

PostgreSQL does not search users_a_h or users_q_z.

Visual flow
              users (Logical Table)
                      │
      PARTITION BY LIST (LEFT(name,1))
                      │
       ┌──────────────┼──────────────┐
       │              │              │
       ▼              ▼              ▼
   users_a_h      users_i_p      users_q_z
    A-H             I-P            Q-Z
       │              │              │
   Amit,Deepak   Jugal,Mohit    Rohan,Zoya
Why is this fast?

Without partitioning:

users
-------------------------
Amit
Deepak
Jugal
Mohit
Rohan
Zoya

The database may have to check the whole table.

With partitioning:

users_i_p
----------
Jugal
Mohit

It only checks the relevant partition, so queries can be much faster for very large datasets. This optimization is called partition pruning.