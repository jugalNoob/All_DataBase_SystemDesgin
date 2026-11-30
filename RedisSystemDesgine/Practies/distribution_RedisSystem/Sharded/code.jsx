3. Sharding — different data on different nodes

Suppose we have 3 Redis nodes:

Node A
Node B
Node C

We don't want every node to contain all data.

Instead:

user:101 → Node A
user:102 → Node B
user:103 → Node C

This is sharding.

In Redis Cluster, Redis uses hash slots.

Conceptually:

              Redis Cluster
                   |
       ┌───────────┼───────────┐
       ↓           ↓           ↓
    Node A       Node B       Node C
   slots         slots        slots
   0-5460       5461-10922   10923-16383

You don't normally write:

if (userId < 1000) {
   nodeA.set(...)
}

Instead, use a Redis Cluster client.