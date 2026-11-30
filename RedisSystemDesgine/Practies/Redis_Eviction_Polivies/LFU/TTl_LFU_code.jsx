13. Use TTL + LRU together

This is actually what I recommend for many of your backend projects.

Docker:

services:

  redis:
    image: redis:7.4

    ports:
      - "6379:6379"

    command: >
      redis-server
      --maxmemory 100mb
      --maxmemory-policy allkeys-lru

Node.js:

await redis.set(
  "user:101",
  JSON.stringify({
    name: "Jugal"
  }),
  "EX",
  300
);

Now you have two protections:

                    Cache
                      |
             ┌────────┴────────┐
             ↓                 ↓
            TTL               LRU
             |                 |
        time expires      memory full
             |                 |
             ↓                 ↓
          delete          delete candidate