Yes. Exactly. ✅

If User 1 searches phone and User 2 searches the same phone query while User 1 is loading MongoDB, User 2 does not need to hit MongoDB.

Example

User 1:

GET /products?category=phone

Cache doesn't exist:

products:phone ❌

User 1 gets the lock:

lock:products:phone ✅

Then:

User 1
   ↓
MongoDB
   ↓
phone products
   ↓
Redis:
products:phone
   ↓
phone products

Now User 2 searches:

GET /products?category=phone

User 2 checks:

products:phone

If User 1 has already put the data there:

products:phone ✅

User 2 gets:

Redis → phone products

No MongoDB query. ✅

So the final flow is
User 1                         User 2
   │                              │
   │ search phone                 │ search phone
   ↓                              ↓
Redis MISS                    Redis MISS
   │                              │
   ↓                              ↓
Get lock ✅                   Try same lock ❌
   │                              │
   ↓                              ↓
MongoDB                      wait 100ms
   │                              │
   ↓                              ↓
Get phone data               Check Redis
   │                              │
   ↓                              ↓
Save products:phone          products:phone ✅
   │                              │
   └──────────→ Redis ←───────────┘
                                  │
                                  ↓
                              Return data
The key idea

Because both users search the same query:

User 1 → phone
User 2 → phone

they use the same cache key:

products:phone

Therefore User 2 can reuse User 1's cached result.

But if User 2 searches:

laptop

then:

products:laptop

is a different key, so the phone cache doesn't help the laptop request.

That's the whole idea behind cache stampede protection: when many users request the same uncached data at the same time, only one request hits MongoDB and the others reuse the newly populated cache.