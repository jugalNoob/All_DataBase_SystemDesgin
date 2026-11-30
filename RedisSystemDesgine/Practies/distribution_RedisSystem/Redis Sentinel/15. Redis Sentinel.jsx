15. Redis Sentinel

Redis Sentinel is different from Redis Cluster.

Sentinel mainly provides:

Monitoring
Failure detection
Automatic failover
Configuration discovery

Architecture:

                Sentinel 1
                   |
                Sentinel 2
                   |
                Sentinel 3
                   |
                   v
             Redis Primary
                /      \
               /        \
              v          v
          Replica 1   Replica 2

If primary fails:

Primary ❌

Sentinel detects failure

       ↓

Replica 1 promoted

       ↓

New Primary