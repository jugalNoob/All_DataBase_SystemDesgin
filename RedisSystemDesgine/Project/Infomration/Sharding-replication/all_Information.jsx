Conceptually:

user:1 ──→ Master 1

user:2 ──→ Master 3

user:3 ──→ Master 2

user:4 ──→ Master 1

You don't manually distribute them.

11. Now understand the full architecture
                         Node.js
                            |
                            |
                    ioredis Cluster
                            |
          ┌─────────────────┼─────────────────┐
          |                 |                 |
          ↓                 ↓                 ↓
     Master 1           Master 2           Master 3
     Shard #1           Shard #2           Shard #3
          |                 |                 |
          ↓                 ↓                 ↓
     Replica 1          Replica 2          Replica 3

This is the important relationship:

                REDIS CLUSTER
                     |
          ┌──────────┼──────────┐
          ↓          ↓          ↓
       Sharding   Sharding   Sharding
          |          |          |
       Master 1   Master 2   Master 3
          |          |          |
       Replica    Replica    Replica
12. What happens when Master 1 dies?

Before:

Master 1
    |
    ↓
Replica 1

Kill it:

docker stop redis-master-1

Now the cluster can detect the failure and promote its replica, assuming the cluster has quorum and the configured failover conditions are satisfied:

Master 1 ❌
    |
    ↓
Replica 1
    |
    ↓
NEW MASTER

This is the high availability part.

13. Very important distinction

Don't think:

Cluster = just multiple Redis containers

No.

You need Redis configured with:

--cluster-enabled yes

and then you must actually create the cluster with:

redis-cli --cluster create ...

Otherwise you simply have:

Redis 1
Redis 2
Redis 3
Redis 4
Redis 5
Redis 6

They are separate Redis servers.

14. Your final mental model
                     APPLICATION
                          |
                          ↓
                  ioredis Cluster
                          |
              ┌───────────┼───────────┐
              ↓           ↓           ↓
          MASTER 1     MASTER 2     MASTER 3
          SHARD 1      SHARD 2      SHARD 3
              |           |           |
              ↓           ↓           ↓
          REPLICA 1    REPLICA 2    REPLICA 3
One-line:
Sharding  → different data on different masters
Replica   → copy of each master's data
Cluster   → combines the nodes and manages slots/routing/failover

One correction to keep in mind: cluster does not mean "replication" by itself. Redis Cluster supports both sharding and replica-based failover, but you configure those pieces separately.