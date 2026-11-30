🟢 Sorting & Pagination


29. How to sort documents?

Example:

Ascending:

User.find()
.sort({
age:1
})

Descending:

User.find()
.sort({
age:-1
})


30. What is limit()?

Limits number of documents.

Example:

User.find()
.limit(10)

Returns only 10 users.

31. What is skip()?


Skips documents.

Example:

User.find()
.skip(20)
.limit(10)

Means:

Skip first 20
Return next 10



32. How to implement pagination?

Example:

Page 3:

const page=3;
const limit=10;


User.find()
.skip(
(page-1)*limit
)
.limit(limit)

Calculation:

(3-1)*10

=20

Skip 20 records.

33. Why skip() is slow on large collections?

Because MongoDB still scans skipped documents.

Example:

skip(1000000)

MongoDB:

Read 1 million documents

Discard them

Return next data

Slow.

34. Better alternative to skip()

Use Cursor-based pagination.

Example:

Instead of:

page=1000

Use:

lastId=65abc123

Query:

User.find({
_id:{
$gt:lastId
}
})
.limit(10)

Advantages:

Faster
Works with millions of records

Next Part:

Schema Types + Validation + Middleware Hooks + Virtuals + Populate + Aggregation Pipeline.