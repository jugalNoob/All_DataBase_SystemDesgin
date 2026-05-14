3. Redis → Key-Value Storage (Speed Layer)

Redis is not schema-based. It is:

KEY → VALUE

Example:
user:123 → { name: "John", age: 25 }

API caching example:
API

| API                  | Redis Key       |
| -------------------- | --------------- |
| GET /user/123        | user:123        |
| GET /products?page=2 | products:page:2 |



Redis key purpose:
Cache data
Store sessions
Rate limiting
Distributed lock
🔥 Redis Key Idea:

“I store temporary fast-access data using a string key”

No schema, no index system.