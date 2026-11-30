1. First understand the problem

Suppose Redis has limited memory:

Redis
RAM = 1 GB

You keep adding cache:

user:1
user:2
user:3
...
user:1,000,000

Eventually:

Redis memory = FULL ❌

Redis needs to remove some keys.

That process is called:

Cache Eviction
                    Redis Memory
                         |
                    Memory Full
                         |
                         ↓
                  Eviction Policy
                         |
          ┌──────────────┼──────────────┐
          ↓              ↓              ↓
         LRU            LFU            TTL