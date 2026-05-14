🔥 PART 1: BASIC QUESTIONS
❓1. What is HTTP caching?

Answer:
HTTP caching stores server responses so future
 requests can be served faster without hitting the database.

👉 Benefit:

Faster response time
Reduced server load


❓2. What is Cache-Control?

Answer:
A response header that tells the
 browser how and how long to cache data.

Example:

Cache-Control: public, max-age=60

❓3. Difference: no-cache vs no-store?

Answer:

Header	Meaning
no-store	Do not store at all
no-cache	Store but must revalidate

👉 Key:

no-store = strict (security)
no-cache = flexible (performance)


❓4. What is max-age?

Answer:
Defines how long (in seconds) a response is considered fresh.

Example:

Cache-Control: max-age=60

🧠 PART 2: ETAG & VALIDATION


❓5. What is ETag?

Answer:
A unique identifier (hash) representing a 
specific version of a resource.

❓6. How does ETag work?

Answer:

1. Server sends ETag

2. Client stores it


3. Next request → sends If-None-Match

4. Server compares


   → same → 304
   → different → new data

❓7. What is 304 Not Modified?

Answer:
Response indicating data hasn’t changed
, so client should use cached version.


❓8. ETag vs Last-Modified?


| Feature  | ETag         | Last-Modified |
| -------- | ------------ | ------------- |
| Accuracy | High         | Medium        |
| Based on | Hash         | Timestamp     |
| Use case | Dynamic data | Static data   |



❓9. Why is ETag better?

Answer:
Because it detects even small changes in content,
 not just time changes.

⚡ PART 3: REDIS CACHING


❓10. Why use Redis for caching?

Answer:
Redis is an in-memory database, so it provides extremely fast read/write operations.

❓11. Cache hit vs cache miss?

Answer:

Cache hit → data found in Redis
Cache miss → fetch from DB
❓12. What is TTL?

Answer:
Time-To-Live defines how long data stays in cache.

❓13. What is cache invalidation?

Answer:
Removing or updating stale data in cache when the original data changes.

👉 Hardest problem in caching.

❓14. Write-through vs Cache-aside?



| Pattern       | Meaning                   |
| ------------- | ------------------------- |
| Cache-aside   | App manages cache         |
| Write-through | Write DB + cache together |

🔁 PART 4: IDEMPOTENCY
❓15. What is idempotency?

Answer:
An operation that produces the same result even if executed multiple times.

❓16. Why is idempotency important?

Answer:
To prevent duplicate operations like double payments or repeated orders.

❓17. What is Idempotency-Key?

Answer:
A unique key sent by client to identify a request.

❓18. How does idempotency work?

Answer:

1. Client sends key
2. Server checks Redis
3. If exists → return old response
4. Else → process and store result

❓19. Idempotency vs Locking vs Queue?

Answer:

Method	Use


| Method      | Use                 |
| ----------- | ------------------- |
| Idempotency | Prevent duplicates  |
| Locking     | Prevent concurrency |
| Queue       | Async processing    |



🚦 PART 5: RATE LIMITING
❓20. What is rate limiting?

Answer:
Restricting number of requests per user/IP in a given time.

❓21. Why rate limiting?

Answer:

Prevent abuse
Protect server
Ensure fairness
❓22. Algorithms?

Answer:

Fixed window
Sliding window
Token bucket (best)
❓23. Token bucket?

Answer:
Tokens are added at a fixed rate; requests consume tokens.

🧾 PART 6: X-REQUEST-ID
❓24. What is X-Request-ID?

Answer:
A unique ID assigned to each request for tracking across services.

❓25. Why needed?

Answer:

Debugging
Logging
Distributed tracing
🔥 PART 7: ADVANCED QUESTIONS
❓26. ETag vs Redis cache?

Answer:

Feature	ETag	Redis
Type	Client-side validation	Server-side cache
Data stored	No	Yes
Speed	Medium	Fast

👉 Best practice: Use both together

❓27. What is stale cache problem?

Answer:
When cached data is outdated but still served.

❓28. How to handle stale data?

Answer:

TTL
Invalidation
Background refresh
❓29. How does CDN caching work?

Answer:
Stores content closer to users (edge servers) to reduce latency.

❓30. What is cache stampede?

Answer:
Multiple requests hit DB when cache expires simultaneously.

👉 Solution:

Locking
Pre-warming cache
🏗️ PART 8: SYSTEM DESIGN QUESTIONS
❓31. Design a scalable caching system

Answer:

Client
  ↓
Load Balancer
  ↓
API Servers
  ↓
Redis Cluster (cache)
  ↓
Database

❓32. How to handle 10K requests/sec?

Answer:

Use Redis caching
Horizontal scaling
Load balancer
Async processing
❓33. How to prevent duplicate payments?

Answer:
Use idempotency key + Redis storage

❓34. How to scale Redis?

Answer:

Redis Cluster
Sharding
Replication
❓35. How Netflix caches APIs?

Answer:

CDN (edge caching)
Redis (backend cache)
ETag validation
🎯 FINAL INTERVIEW TIP

When interviewer asks:

👉 “Design system”

Think like this:

Problem	Tool



| Problem           | Tool        |
| ----------------- | ----------- |
| Slow API          | Cache       |
| Duplicate request | Idempotency |
| Too many users    | Rate limit  |
| Data sync         | ETag        |
| Debugging         | Request ID  |
