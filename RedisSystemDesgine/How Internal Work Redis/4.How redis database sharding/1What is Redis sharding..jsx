Redis sharding is one of the most important distributed systems concepts in system design interviews. Let’s break it down deeply, step-by-step, like how it actually works inside Redis.

🧠 1. What is Redis sharding?

Sharding = splitting data across multiple machines (nodes) so no single Redis server handles everything.

Instead of:

1 Redis server → 100% data + load


We do:

Redis Node A → part of data
Redis Node B → part of data
Redis Node C → part of data