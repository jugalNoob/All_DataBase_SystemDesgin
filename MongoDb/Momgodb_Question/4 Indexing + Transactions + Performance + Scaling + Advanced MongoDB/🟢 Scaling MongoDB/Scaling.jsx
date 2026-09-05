🟢 Scaling MongoDB
22. What is Replication?

Replication means maintaining multiple copies of data.

Example:

Primary

   |
----------------

Secondary
Secondary

Benefits:

High availability
Disaster recovery
23. What is Replica Set?

A replica set is a group of MongoDB servers that maintain the same data.

Example:

Replica Set

Primary
 |
 +-- Secondary
 |
 +-- Secondary
24. What is Primary?

Primary is the main writable database.

Operations:

Insert
Update
Delete

go to Primary.

25. What is Secondary?

Secondary copies data from Primary.

Normally:

Primary
 |
Replication
 |
Secondary

Can handle read requests.

26. What is Automatic Failover?

If Primary crashes:

Primary Down

       |

Election

       |

Secondary becomes Primary

MongoDB automatically chooses new Primary.

27. What is Sharding?

Sharding means distributing data across multiple servers.

Example:

Without sharding:

Server
 |
1 Billion Users

Problem:

Storage limit
Performance issues

With sharding:

Shard 1
Users 1-10 million

Shard 2
Users 10-20 million

Shard 3
Users 20-30 million
28. Why use Sharding?

For:

Huge datasets
High traffic
Horizontal scaling
29. What is Shard Key?

Shard key decides where data is stored.

Example:

{
userId:12345
}

MongoDB uses:

userId
 |
Choose shard
30. What happens if you choose a bad Shard Key?

Problems:

Hotspot

Example:

All users have increasing IDs:

Shard 1
123
124
125
126

One shard receives all writes.

Poor Distribution

Data not evenly distributed.