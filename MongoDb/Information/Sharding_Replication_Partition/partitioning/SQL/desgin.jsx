If you want to partition users by the first letter of their name, you can think of it like this:

                Application
                     │
                     │
      SELECT * FROM users WHERE name = 'Jugal'
                     │
                     ▼
          Logical Table: users
                     │
      (Partition by first letter of name)
                     │
      ┌──────────┬──────────┬──────────┐
      │          │          │          │
      ▼          ▼          ▼          ▼
 users_A_H   users_I_P   users_Q_Z   users_Others
 (A-H)        (I-P)        (Q-Z)       (Numbers, etc.)
      │          │          │          │
      └──────────┴──────────┴──────────┘
                     │
             Same Database Server
Example
Name	Stored In
Amit	users_A_H
Deepak	users_A_H
Jugal	users_I_P
Mohit	users_I_P
Rohan	users_Q_Z
Zoya	users_Q_Z

When you run:

SELECT * FROM users WHERE name = 'Jugal';

The database knows "J" belongs to the users_I_P partition, so it searches only that partition instead of all partitions.

This is called partitioning by a partition key. Here, the partition key is the first letter of the name column.