

In backend system design (especially with Node.js APIs and databases like MongoDB),
] interviewers often ask the difference between Offset Pagination, Cursor
 Pagination, and Keyset Pagination.

I’ll explain them simply + architecture + when to use.

1️⃣ Offset Pagination
Concept
| Feature      | Offset Pagination    | Cursor Pagination |
| ------------ | -------------------- | ----------------- |
| Query        | skip + limit         | _id > cursor      |
| Performance  | slow for large pages | very fast         |
| Page numbers | yes                  | no                |
| DB scan      | large                | small             |
| Used by      | simple apps          | large systems     |


      
Use page number + limit.

Formula

skip = (page - 1) × limit

Query
db.users.find()
.sort({ createdAt:-1 })
.skip(20)
.limit(10)


Example

page = 3
limit = 10
skip = 20

Architecture
Client
   │
   ▼
API (Node.js)
   │
   ▼
MongoDB
skip + limit

Advantages
✔ easy to implement
✔ good for small datasets
✔ simple page navigation

Problems
✖ slow for large datasets
✖ database scans skipped rows


Example

skip 1,000,000


Database still scans 1M rows.

2️⃣ Cursor Pagination
Concept

Instead of page numbers, use last record cursor.

Example API

GET /users?cursor=65a9d&limit=10

Query
db.users.find({
 _id: { $gt: cursor }
})
.sort({ _id:1 })
.limit(10)

Architecture
Client
   │
   ▼
API
   │
   ▼
MongoDB
_id > cursor

Advantages
✔ faster
✔ scalable
✔ no large scanning

Problems
✖ no direct page number
✖ harder to implement

3️⃣ Keyset Pagination (Most Scalable)

This is advanced cursor pagination using sorted indexed fields.

Example sorting by time.

Query

db.posts.find({
 createdAt:{ $lt:lastTime }
})
.sort({ createdAt:-1 })
.limit(10)


Used in feeds like:

Instagram
Twitter
LinkedIn

Architecture
Client
   │
   ▼
API Server
   │
   ▼
Database
(createdAt < lastTimestamp)

4️⃣ Visual Comparison
OFFSET PAGINATION

Page 1 → 1-10
Page 2 → 11-20
Page 3 → 21-30

(skip scanning required)

CURSOR PAGINATION

Page1 → lastID=10
Page2 → _id > 10
Page3 → _id > 20

5️⃣ Comparison Table


| Feature      | Offset          | Cursor | Keyset       |
| ------------ | --------------- | ------ | ------------ |
| Page numbers | Yes             | No     | No           |
| Performance  | Slow large data | Fast   | Fastest      |
| Complexity   | Easy            | Medium | Advanced     |
| Use case     | admin dashboard | APIs   | social feeds |



6️⃣ Real Production Use

Offset pagination used in:

Admin dashboards
Reports


Cursor pagination used in:

API lists
large datasets


Keyset pagination used in:

social feeds
activity logs


Companies like:

Instagram

Twitter

Netflix

use cursor/keyset pagination for scalability.

7️⃣ Perfect Interview Answer

If interviewer asks:

How do you design scalable pagination?

Answer:

For small datasets I use offset pagination.

For large datasets I use cursor pagination using indexed fields like _id or createdAt.

For very large feeds I use keyset pagination which f