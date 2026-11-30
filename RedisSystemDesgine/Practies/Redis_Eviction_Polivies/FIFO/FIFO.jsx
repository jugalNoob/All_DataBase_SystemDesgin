2. FIFO
FIFO = First In, First Out

Meaning:

Remove the item that entered the cache first.

Think of a queue:

FIRST                         LAST
  ↓                             ↓
[A] → [B] → [C] → [D]

If Redis needs to remove something:

[A] ❌ removed

Then:

[B] → [C] → [D]
Example

You add:

10:00 → user:1
10:01 → user:2
10:02 → user:3
10:03 → user:4

FIFO removes:

user:1

because it was inserted first.

Important Redis point

Redis's standard built-in eviction policies are primarily based on LRU, LFU, TTL, random, and related variants. Redis does not have a standard maxmemory-policy fifo setting like some caches do.

So FIFO is useful as a general cache eviction concept, but don't expect to configure Redis with:

maxmemory-policy fifo