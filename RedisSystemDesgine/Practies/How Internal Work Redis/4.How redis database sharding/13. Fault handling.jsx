💥 13. Fault handling (failover)

If Node A dies:

Replica A1 promoted
Cluster reassigns slots
Clients update routing

Handled by:

Redis Sentinel or cluster failover system