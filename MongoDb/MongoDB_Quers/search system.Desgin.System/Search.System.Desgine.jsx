Designing a database for a scalable search system (used in APIs built with Node.js and databases like MongoDB) requires thinking about schema, indexing, search fields, and scaling.

I’ll show a simple → scalable database design.

1️⃣ Basic Search Use Case

Example: Product search API

GET /search?q=laptop


Users search by:

name
description
category
price
rating

2️⃣ Database Collection Design

Collection: products

Example document

{
  "_id": "p101",
  "name": "Gaming Laptop",
  "description": "High performance laptop",
  "category": "electronics",
  "price": 1200,
  "rating": 4.5,
  "tags": ["laptop","gaming","computer"],
  "createdAt": "2026-03-12"
}


Fields explained

| Field       | Purpose                 |
| ----------- | ----------------------- |
| `_id`       | unique identifier       |
| name        | searchable product name |
| description | product details         |
| category    | filter                  |
| price       | range queries           |
| rating      | sorting                 |
| tags        | keyword search          |
| createdAt   | pagination              |

3️⃣ Important Indexes

Indexes make search fast.

Text index
db.products.createIndex({
 name: "text",
 description: "text"
})


Supports

text search

Category index
db.products.createIndex({ category: 1 })


Used for

category filtering

Pagination index
db.products.createIndex({ createdAt: -1 })


Used for

cursor pagination

4️⃣ Search Query Example
db.products.find({
 $text: { $search: "laptop" }
})
.sort({ rating: -1 })
.limit(10)


Meaning

search laptop
sort by rating
show top results

5️⃣ Advanced Search Query

Example with filters.

db.products.find({
 $text: { $search: "laptop" },
 category: "electronics",
 price: { $lt: 2000 }
})
.sort({ rating: -1 })
.limit(10)

6️⃣ Activity Logging Table

Large systems track searches.

Collection: search_logs

{
  "_id": "log1",
  "query": "laptop",
  "userId": "u10",
  "timestamp": "2026-03-12"
}


Used for

analytics
trending searches
recommendations

7️⃣ Cache Table (Redis)

Search results cached in Redis.

Example key

search:laptop:page1


Value

cached results


TTL

60 seconds

8️⃣ Large System Design

For millions of products, systems add a search engine like:

Elasticsearch

OpenSearch

Database roles

MongoDB → primary data store
Elasticsearch → fast search engine

9️⃣ Data Sync Architecture
User adds product
        │
        ▼
MongoDB
        │
        ▼
Event queue
        │
        ▼
Search index (Elasticsearch)


Event systems often use

Apache Kafka

🔟 Full Database Architecture
                +----------------+
                |    Client      |
                +----------------+
                         |
                         v
                +----------------+
                |  Node.js API   |
                +----------------+
                         |
            +------------+-----------+
            |                        |
            v                        v
      +------------+         +--------------+
      |   Redis    |         |   MongoDB    |
      |   Cache    |         |  Main DB     |
      +------------+         +--------------+
                                      |
                                      v
                               +-------------+
                               | Elasticsearch|
                               | Search Index |
                               +-------------+

1️⃣1️⃣ Interview Explanation

If interviewer asks:

How do you design a scalable search database?

Answer:

I design a schema with searchable fields like name and description,
add text indexes for fast search,
use Redis caching for frequent queries,
store main data in MongoDB,
and use Elasticsearch for full-text search at scale.


