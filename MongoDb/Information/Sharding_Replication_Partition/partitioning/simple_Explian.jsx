Simple definition
Partitioning = Split one logical table into multiple 
physical partitions, usually on the same server.

Sharding = Split the database across multiple servers,
 where each server stores only part of the data.


So your sentence is close. A more accurate version is:

Partitioning splits one logical table into different 

physical parts (partitions), but to the application it
behaves like a single table.



Almost. One small correction:

Partitioning does not store everything in one physical table.

Instead:

You create one logical table (it looks like one table to your application).
The database physically stores the data in multiple partitions.

For example:

Users (logical table)

Physically, the database stores:

users_p1
users_p2
users_p3
users_p4

When you run:

SELECT * FROM users WHERE age > 18;

You query the logical users table, and the database automatically checks the correct partition(s).

Simple definition
Partitioning = Split one logical table into multiple physical partitions, usually on the same server.
Sharding = Split the database across multiple servers, where each server stores only part of the data.

So your sentence is close. A more accurate version is:

Partitioning splits one logical table into different physical parts (partitions), but to the application it behaves like a single table.

