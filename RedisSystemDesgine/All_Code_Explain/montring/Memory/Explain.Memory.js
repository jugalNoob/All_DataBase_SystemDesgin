1. Check total Redis memory

Run:

redis-cli INFO memory

Important fields:

used_memory:12345678
used_memory_human:11.77M
used_memory_rss:15000000
used_memory_rss_human:14.31M
maxmemory:0
maxmemory_human:0B
mem_fragmentation_ratio:1.21

The most important one is:

used_memory_human

It tells you how much memory Redis is currently using.

2. Get only memory usage
redis-cli INFO memory | grep used_memory_human

Example:

used_memory_human:245.32M

So Redis is using approximately 245 MB.

On Windows, if grep doesn't work:

redis-cli INFO memory
3. Check memory used by each key

Very useful for finding large keys:

redis-cli --bigkeys

For example:

Largest string found:
key = user:1000
size = 25.4M

For an individual key:

redis-cli MEMORY USAGE user:1000

Example:

26214400

That's bytes, approximately 25 MB.

4. Set a memory limit

You can configure Redis with:

maxmemory 1gb

Then choose an eviction policy:

maxmemory-policy allkeys-lru

For a cache, a common configuration is:

maxmemory 1gb
maxmemory-policy allkeys-lru

Meaning:

Redis can use up to 1 GB. When it reaches the limit, Redis removes less recently used keys.

5. Monitor Redis continuously

You can use:

redis-cli INFO memory

But for production monitoring, I'd recommend collecting:

used_memory
used_memory_rss
maxmemory
mem_fragmentation_ratio
evicted_keys
keyspace_hits
keyspace_misses
connected clients
commands/sec

For example:

redis-cli INFO stats

and:

redis-cli INFO clients