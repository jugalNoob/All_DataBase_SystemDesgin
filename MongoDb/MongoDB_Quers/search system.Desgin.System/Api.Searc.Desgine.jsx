Search APHere is a clear ASCII system design diagram for a scalable Search API using Node.js, MongoDB, caching with Redis, and load balancing via Nginx.

1️⃣ Complete Scalable Search Architecture
                +-------------------+
                |      Client       |
                | (Browser / App)   |
                +-------------------+
                         |
                         |
                         v
                +-------------------+
                |        CDN        |
                |   HTTP Cache      |
                +-------------------+
                         |
                         |
                         v
                +-------------------+
                |       Nginx       |
                |  Reverse Proxy    |
                +-------------------+
                         |
           +-------------+-------------+
           |             |             |
           v             v             v
     +-----------+  +-----------+  +-----------+
     | Node API  |  | Node API  |  | Node API  |
     | Worker 1  |  | Worker 2  |  | Worker 3  |
     +-----------+  +-----------+  +-----------+
           |             |             |
           +-------------+-------------+
                         |
                         v
                +-------------------+
                |      Redis        |
                |    Cache Layer    |
                +-------------------+
                         |
                         |
                         v
                +-------------------+
                |     Database      |
                |     MongoDB       |
                |   Indexed Query   |
                +-------------------+
                         |
                         |
                         v
                +-------------------+
                | Search Engine     |
                | Elasticsearch     |
                +-------------------+

2️⃣ Request Flow (Step-by-Step)
Step 1 — Client Request
GET /search?q=laptop&page=1

Step 2 — CDN

CDN checks cached response.

If cached → return immediately.

Step 3 — Nginx

Nginx distributes traffic.

Load balancing
Rate limiting
SSL termination

Step 4 — Node.js Cluster

Multiple workers using CPU cores in Node.js.

Worker 1
Worker 2
Worker 3


Handles many concurrent requests.

Step 5 — Redis Cache

Check cache first.

Example key

search:laptop:page1


If hit → return data.

If miss → query database.

Step 6 — Database Query

Query indexed fields in MongoDB.

Example

db.products.find({
 $text:{ $search:"laptop" }
})
.limit(10)

Step 7 — Search Engine (Optional)

Large systems use

Elasticsearch

OpenSearch

for:

full-text search
ranking
analytics

3️⃣ Caching Layers
Layer 1 → CDN cache
Layer 2 → HTTP cache (ETag)
Layer 3 → Redis cache

4️⃣ HTTP Cache Example

Server response

ETag: "abc123"


Next request

If-None-Match: "abc123"


Response

304 Not Modified


Saves bandwidth.

5️⃣ Pagination Layer

Use cursor pagination.

Example query

GET /search?q=laptop&cursor=12345


Database query

_id > cursor


Faster than offset.

6️⃣ Scaling Strategy

For millions of searches per minute:

Horizontal scaling
Node cluster
Load balancing
Database indexing
Caching
Search engine

7️⃣ Interview-Ready Explanation

If interviewer asks:

How would you design a scalable search API?

Answer:

I would use Nginx for load balancing,
Node.js cluster for concurrency,
Redis for caching search results,
MongoDB with indexes for fast queries,
and Elasticsearch for full-text search.

Pagination would use cursor-based pagination
to avoid large offset scans.


💡 Since you are preparing backend + system design interviews, I can also show a “Google-style search system design (10M QPS architecture)” which is one of the most impressive diagrams to explain in interviews.