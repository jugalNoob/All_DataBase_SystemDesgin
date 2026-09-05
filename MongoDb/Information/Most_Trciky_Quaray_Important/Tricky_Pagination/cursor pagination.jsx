✅ 3. Filter + Pagination (MOST IMPORTANT 🔥)

👉 Real API (used everywhere)

export const filterUsers = (country, lastId) => [
  {
    $match: {
      country,
      _id: { $lt: lastId } // cursor pagination
    }
  },
  {
    $sort: { _id: -1 }
  },
  {
    $limit: 10
  }



  /// ---------------------------->>>
localhost:9000/home?limit=10&cursor=687a123456789


Save:

nextCursor = users[9]._id;
Next Request

Client sends:

GET /home?limit=10&cursor=users[9]._id





Complete Example

const limit = Number(req.query.limit) || 10;

const cursor = req.query.cursor;

let query = {};

if (cursor) {

  query._id = { $gt: cursor };

}

const users = await RegisterGet.find(query)
  .sort({ _id: 1 })
  .limit(limit + 1)
  .lean();

let hasMore = false;

if (users.length > limit) {
  hasMore = true;
  users.pop();
}

const nextCursor =

  users.length > 0

    ? users[users.length - 1]._id

    : null;

return res.json({
  data: users,
  nextCursor,
  hasMore
});

Why limit + 1?

If:

limit = 10;

Fetch:

.limit(11)

Scenario:

1 2 3 4 5 6 7 8 9 10 11

The 11th record proves another page exists.

hasMore = true;

Then:

users.pop();

Return only 10 records.


Why Cursor Pagination is Better Than Skip?


Offset pagination:


.find()
.skip(100000)
.limit(10)

MongoDB must scan and skip 100,000 records.

Cursor pagination:

.find({
  _id: { $gt: lastCursor }
})
.limit(10)

MongoDB uses the _id index directly and jumps to the next records.

Interview Answer

Offset Pagination

skip((page - 1) * limit)
limit(limit)

Cursor Pagination

find({
  _id: { $gt: cursor }
})
.sort({ _id: 1 })
.limit(limit + 1)

Cursor pagination is generally preferred for large datasets, infinite scrolling, chat applications, feeds, and social media timelines because it scales much better.