Flow
First request
      ↓
Redis MISS
      ↓
MongoDB
      ↓
No students []
      ↓
Redis SET "[]" TTL 50 sec
      ↓
Response []

Second request:

Redis GET
      ↓
value = "[]"
      ↓
value !== null ✅
      ↓
JSON.parse("[]")
      ↓
[]
      ↓
RETURN

MongoDB is not called.

⚠️ Don't use this
if (value)

It is better to use:

if (value !== null)

because Redis returns null when the key doesn't exist, while "[]" is a non-empty string.

You can think of it like:

null    → Cache MISS → Database
"[]"    → Cache HIT  → Return []
"[{...}]" → Cache HIT → Return students

That's exactly why negative caching/null caching works for cache penetration.