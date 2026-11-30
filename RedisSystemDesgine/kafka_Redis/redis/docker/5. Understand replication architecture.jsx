nderstand replication architecture
Redis Cluster topology
Master 1
redis-1

Port 6379

Replication

Replica 1
redis-4


Master 2
redis-2

Port 6380 externally

Replication

Replica 2
redis-5


Master 3
redis-3

Replication

Replica 3
redis-6



The Redis cluster creation command automatically assigns one replica to each master. Actual replica assignments can vary.