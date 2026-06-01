Easy Memory Trick
Cache Penetration


Data does NOT exist.

Solution:
Bloom Filter
NULL Cache
Cache Breakdown



One HOT key expires.
Solution:
RedLock
Distributed Lock
Cache Avalanche



Many keys expire together.

Solution:
Jitter
Different TTLs
Cache Stampede




Many requests rebuild same cache.
Solution:

RedLock
SWR
Single Flight
Thundering Herd





Many clients hit system together.

Solution:

Jitter
Rate Limit
Backoff

One-Line Interview Answer


Penetration = Missing data attack

Breakdown = One hot key expires

Avalanche = Many keys expire

Stampede = Many requests rebuild cache

Thundering Herd = Many clients hit system
 simultaneously