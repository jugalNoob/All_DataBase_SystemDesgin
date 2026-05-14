🔁 12. Replication in sharded Redis

Each shard has:

Master → Replica(s)


So cluster becomes:

Node A (master) → A1 replica
Node B (master) → B1 replica
Node C (master) → C1 replica
