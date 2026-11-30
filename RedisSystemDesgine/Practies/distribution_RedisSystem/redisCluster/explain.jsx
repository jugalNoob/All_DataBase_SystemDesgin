1. Redis Cluster

This is one of the most important production Redis concepts.

Redis Cluster provides:

Data sharding
Horizontal scaling
High availability through replicas
Automatic failover

Architecture:

                 Application
                      |
                Redis Cluster
                      |
       ┌──────────────┼──────────────┐
       |              |              |
       v              v              v
   Primary A      Primary B      Primary C
       |              |              |
       v              v              v
   Replica A      Replica B      Replica C

For example:

Primary A
slots 0-5460

Primary B
slots 5461-10922

Primary C
slots 10923-16383

Redis Cluster uses 16,384 hash slots.