1. EX = Expiration

EX means:

Set this key with a TTL in seconds.

await redis.set("user:1", "Jugal", "EX", 60);

Meaning:

user:1 = Jugal
TTL = 60 seconds

After 60 seconds:

user:1 → deleted automatically

You can check:

await redis.ttl("user:1");

You might get:

59
EX does NOT mean "only if..."

It only controls expiration.

EX 60
 ↓
expire after 60 seconds