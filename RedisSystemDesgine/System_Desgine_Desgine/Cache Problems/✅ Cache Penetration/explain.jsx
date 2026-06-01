1. Cache Penetration
Meaning

User requests data that does not exist
 in Redis and 
does not exist in MongoDB.

Example:

GET /user/999999999

User ID doesn't exist.

Flow:

Redis MISS
    │
    ▼
MongoDB MISS
    │
    ▼
Return Not Found

If attackers send:

1M fake IDs

Then:

Redis MISS
MongoDB MISS

Redis MISS
MongoDB MISS

Redis MISS
MongoDB MISS

MongoDB gets overloaded.

:-:

Solution 1: Null Cache

Store:

user:999999 = NULL
TTL=60

Next request:

Redis HIT

No DB call.

:-:
Solution 2: Bloom Filter

Before Redis:

Request
   │
   ▼
Bloom Filter

If ID definitely doesn't exist:

Reject

No Redis.

No MongoDB.