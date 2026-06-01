3. RedLock

RedLock is a special Distributed Lock algorithm for Redis.

Normal Lock
SET lock:key

If Redis crashes:

Lock Lost

Problems may occur.

RedLock

Uses multiple Redis nodes.

Redis 1
Redis 2
Redis 3
Redis 4
Redis 5

Need majority.

3/5 Success

Lock is valid.

Use Cases
Payment systems
Inventory systems
Order processing
Interview
Distributed Lock = Concept

RedLock = Redis implementation of distributed locking