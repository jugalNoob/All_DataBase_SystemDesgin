 Distributed RedisVery simply:

Instead of depending on one Redis server, we use multiple Redis nodes that work together.

Example:

                    Application
                         |
             ┌───────────┴───────────┐
             |                       |
             v                       v
        Redis Node 1            Redis Node 2
             |                       |
             v                       v
        Redis Node 3            Redis Node 4

But there are different ways to distribute Redis.

The major concepts are:

Redis Replication
Redis Sentinel
Redis Cluster
Sharding
Consistent Hashing
Replication + Sharding
Multi-region Redis