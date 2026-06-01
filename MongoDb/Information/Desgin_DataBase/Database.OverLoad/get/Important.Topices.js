GET Side (Read Overload)

When too many users are reading data:

1M users
   ↓
GET /products
   ↓
MongoDB overloaded

Solutions:

1. Cache
User
 ↓
Redis
 ↓ (miss)
MongoDB

Reduces database reads.

Example:

GET /product/1

Store result in Redis.

2. Query Optimization

Bad:

db.users.find({})

Good:

db.users.find(
  { status: "active" },
  { name: 1, email: 1 }
)

Only fetch required data.

3. Pagination

Bad:

db.posts.find()

Returns:

1,000,000 rows

Good:

db.posts.find().limit(20)

or cursor pagination.

4. Indexing

Without index:

COLLSCAN
1M documents

With index:

IXSCAN
few documents

Huge performance improvement.