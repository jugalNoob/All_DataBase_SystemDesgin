14. TTL + LRU can work together

This is where it gets interesting.

You can have:

Redis
maxmemory = 100 MB
policy = allkeys-lru

and individual keys can also have TTL:

await redis.set(
  "product:101",
  JSON.stringify(product),
  {
    EX: 300
  }
);

Now there are two concepts:

Product cache
     |
     ├── TTL = 5 minutes
     |
     └── LRU = memory-pressure eviction

If the key lives for 5 minutes, it naturally expires.

But if Redis becomes full before those 5 minutes, the eviction policy can remove keys to make room.