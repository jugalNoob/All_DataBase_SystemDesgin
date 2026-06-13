Pagination Example

Page 1:

SELECT *
FROM users
ORDER BY id
LIMIT 10 OFFSET 0;

Page 2:

SELECT *
FROM users
ORDER BY id
LIMIT 10 OFFSET 10;

Page 3:

SELECT *
FROM users
ORDER BY id
LIMIT 10 OFFSET 20;

Formula:

OFFSET = (page_number - 1) * page_size

Example:

Page = 4
Page Size = 10

OFFSET = (4 - 1) * 10
OFFSET = 30
MongoDB Equivalent

SQL:

SELECT *
FROM users
ORDER BY age DESC
LIMIT 10 OFFSET 20;

MongoDB:

db.users.find()
  .sort({ age: -1 })
  .skip(20)
  .limit(10)

Interview point: OFFSET/SKIP becomes slow for very large datasets because the database still has to scan past the skipped rows. For large-scale pagination, cursor-based pagination (keyset pagination) is usually preferred.