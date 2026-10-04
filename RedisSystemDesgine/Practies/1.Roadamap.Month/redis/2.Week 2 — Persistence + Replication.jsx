Week 2 — Persistence + Replication

This is VERY important for interviews and production systems.

RDB Snapshot

Understand:

fork()
copy-on-write
dump.rdb
snapshot intervals
AOF (Append Only File)

Learn:

appendfsync
rewrite process
durability vs performance
Durability Concept

Durability∝fsync frequency

More fsync → safer data → slower writes.



::::::::---::

Replication

Topics:

master-replica
PSYNC
replication backlog
partial resync
failover

Then learn:

Sentinel
Redis Cluster