4. LRU — Least Recently Used

Now the important difference.

LRU means:

If Redis memory becomes full, remove keys that haven't been used recently.

You configure this in Redis:

maxmemory 100mb
maxmemory-policy allkeys-lru

Meaning:

Redis RAM
   ↓
100 MB limit
   ↓
Memory becomes full
   ↓
LRU
   ↓
Remove less recently used keys
5. Run Redis with LRU

If you're using Docker:

services:

  redis:
    image: redis:7.4

    ports:
      - "6379:6379"

    command: >
      redis-server
      --maxmemory 100mb
      --maxmemory-policy allkeys-lru

Start:

docker compose up -d

Now Redis uses:

Maximum memory = 100 MB
Policy = LRU
6. Node.js code for LRU

Your Node.js code doesn't need to say:

removeLRU()

Redis does it automatically.

You just store data normally:

await redis.set(
  "product:1",
  JSON.stringify({
    name: "iPhone"
  })
);

await redis.set(
  "product:2",
  JSON.stringify({
    name: "MacBook"
  })
);

await redis.set(
  "product:3",
  JSON.stringify({
    name: "AirPods"
  })
);

Then users access:

await redis.get("product:1");

This makes product:1 recently used.

Conceptually:

product:1 → recently used
product:2 → old
product:3 → old

If Redis needs memory:

product:2 / product:3
       ↓
LRU candidates
7. Important: LRU is not "delete after X minutes"

This is the biggest difference.

TTL:

60 seconds
   ↓
DELETE

LRU:

Memory full
   ↓
Which key is least recently used?
   ↓
DELETE that key

Example:

TTL:

product:1
   ↓
EX 60
   ↓
60 seconds
   ↓
delete

But LRU:

Redis memory full
       ↓
product:1 used recently
product:2 used 1 hour ago
product:3 used 2 hours ago
       ↓
product:3 is candidate