4. Replication

Replication means:

Copy data from one Redis server to another.

Example:

             PRIMARY
           Redis Node 1
           user:101
           user:102
           user:103
                |
          replication
                |
        ┌───────┴────────┐
        |                |
        v                v
     Replica 1        Replica 2

Primary handles writes.

Replicas normally handle reads.

WRITE
  |
  v
Primary
  |
  +---- Replica 1
  |
  +---- Replica 2
5. Why replication?

Suppose:

Primary Redis
     ❌

You can promote a replica.

Before:

Primary
  |
  +-- Replica 1
  +-- Replica 2

After failure:

Replica 1
    |
    +-- becomes Primary

This provides high availability.

6. Important problem: replication is not sharding

This is very important for interviews.

Suppose:

Primary:
RAM = 32 GB

and you create:

Replica 1 = 32 GB
Replica 2 = 32 GB

You now have:

32 GB
+
32 GB
+
32 GB

But the same data exists on every node.

You have not increased your unique data capacity to 96 GB.

You have increased:

availability
read capacity

but not unique storage capacity.