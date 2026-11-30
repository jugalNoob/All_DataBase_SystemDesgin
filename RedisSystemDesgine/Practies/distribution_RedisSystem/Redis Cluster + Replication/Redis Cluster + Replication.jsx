4. Redis Cluster + Replication

A more realistic architecture:

                    Application
                         |
                  Redis Cluster
                         |
       ┌─────────────────┼─────────────────┐
       |                 |                 |
       v                 v                 v
    Primary A         Primary B         Primary C
       |                 |                 |
       v                 v                 v
   Replica A          Replica B          Replica C

If Primary A dies:

Primary A ❌
     |
     v
Replica A
     |
     ↓
becomes Primary

This gives:

Sharding
+
Replication
+
Automatic failover