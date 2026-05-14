MongoDB & Node.js Interview Q&A
1️⃣ Indexing & Optimization

Q: What types of indexes have you used in MongoDB and when?
A: I’ve used single-field, compound, unique, sparse, TTL, text, geospatial, hashed, wildcard, and covered queries. I choose indexes based on query patterns: single-field for simple filters, compound for multi-field queries, unique for data integrity, sparse for optional fields, TTL for auto-expiring docs, text/geospatial for search, and wildcard for dynamic fields.

Q: How do you know if your query is using an index efficiently?
A: I use .explain("executionStats") to check if IXSCAN is used versus COLLSCAN. I look at totalKeysExamined vs totalDocsExamined to verify if the query is covered or fetching unnecessary documents.

Q: What is a covered query and why is it useful?
A: A covered query is one where all fields returned are in the index, so MongoDB doesn’t need to fetch documents. This improves performance significantly by reducing disk I/O.

2️⃣ Concurrency & Transactions

Q: How do you handle atomicity and concurrency in MongoDB?
A: I use multi-document transactions with sessions. For isolation, I use snapshot isolation to avoid dirty reads and serializable isolation when strict consistency is required. I also implement optimistic/pessimistic concurrency patterns depending on the conflict risk.

Q: How do you prevent duplicate operations in high-traffic APIs?
A: I implement idempotency using Redis middleware or unique keys, ensuring repeated requests don’t create duplicate writes.

3️⃣ Reliability & Scalability

Q: How do you make MongoDB systems resilient and scalable?
A: I use replica sets for high availability, sharding for horizontal scaling, circuit breakers and load shedding to handle high load, and connection pool monitoring to prevent resource exhaustion.

Q: What is load shedding in Node.js/MongoDB systems?
A: Load shedding limits incoming requests when the system is under high CPU/event-loop lag to maintain stability and prevent crashes.

4️⃣ Schema Design

Q: How do you choose between embedded, referenced, and hybrid schemas?
A:

Embedded: For frequently accessed nested data (fast reads, fewer queries)

Referenced: To normalize and reduce duplication (good for large collections or shared data)

Hybrid: Mix of both, balancing read/write efficiency and flexibility.
Example: Chat systems often use hybrid schemas for messages (embedded) and user references (referenced).

5️⃣ Monitoring & Observability

Q: How do you monitor MongoDB performance in production?
A: I monitor connection pools, slow queries, replica lag, cache hit rates, and system metrics. I also use load testing (k6) and custom logs/metrics to detect bottlenecks early.

Q: How do you optimize queries that are running slow?
A: I analyze .explain(), create/adjust indexes, implement covered queries, reduce unnecessary fields, and sometimes use caching (Redis) or denormalization for heavy read queries.

6️⃣ Practical Impact

Q: Can you give an example of applying these practices in a project?
A: In a chat system and payment project, I used compound indexes and covered queries for fast lookups, transactions for atomic operations, replica sets and sharding for scalability, and load shedding & monitoring to handle spikes. This resulted in <50ms query times and zero downtime under high load.