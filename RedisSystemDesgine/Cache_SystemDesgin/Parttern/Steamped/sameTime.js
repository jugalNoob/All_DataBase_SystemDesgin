One-line definition

The Redis lock prevents multiple requests from hitting MongoDB at the same time when the same cache entry is missing.




Example

User 1 searches phone:

User 1
 ↓
Redis: products:phone ❌
 ↓
Lock: lock:products:phone
 ↓
NX → ✅ gets lock
 ↓
MongoDB ⏳

While User 1 is still waiting for MongoDB, User 2 searches phone:

User 2
 ↓
Redis: products:phone ❌
 ↓
Tries lock:products:phone
 ↓
NX → ❌ already exists
 ↓
Wait/check Redis

Then User 1 finishes:

MongoDB
 ↓
Redis: products:phone ✅
 ↓
DEL lock:products:phone

User 2 checks Redis:

Redis: products:phone
        ↓
       ✅
        ↓
Return data

So:

User 1 → MongoDB
User 2 → Redis

Only User 1 hits MongoDB.

If User 2 comes later

If User 1 has already finished:

products:phone ✅

User 2 simply:

User 2
 ↓
Redis
 ↓
products:phone ✅
 ↓
Return