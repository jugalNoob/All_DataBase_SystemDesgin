7. Sharding

Sharding means:

Split data across different Redis nodes.

Example:

                    Redis
                      |
          ┌───────────┼───────────┐
          |           |           |
          v           v           v
       Shard 1     Shard 2     Shard 3
       users       users       users
       1-1000      1001-2000   2001-3000

Now data is distributed.

Example:

user:101
      ↓
Shard 1

user:1500
      ↓
Shard 2

user:2800
      ↓
Shard 3

This allows horizontal scaling.

8. Hash-based sharding

A simple approach:

shard = hash(key) % number_of_shards

Example:

hash("user:101") % 3

Suppose result:

1

Then:

user:101 → Shard 1

Another:

hash("user:500") % 3 = 2

Therefore:

user:500 → Shard 2
9. Big problem with normal hashing

Suppose you have:

3 Redis nodes

Formula:

hash(key) % 3

Then:

user A → Node 0
user B → Node 1
user C → Node 2

Now add another node:

4 Redis nodes

Formula becomes:

hash(key) % 4

Many keys change their destination.

Before:

user A → Node 0
user B → Node 1
user C → Node 2

After:

user A → Node 3
user B → Node 0
user C → Node 1

This causes huge cache redistribution.