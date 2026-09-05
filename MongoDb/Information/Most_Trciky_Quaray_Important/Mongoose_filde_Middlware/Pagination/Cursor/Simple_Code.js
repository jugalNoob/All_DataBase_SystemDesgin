const users = await RegisterGet.find({
  _id: { $gt: 103 }
})
.sort({ _id: 1 })
.limit(3);


Complete Example

const limit = Number(req.query.limit) || 10;

const cursor = req.query.cursor;

let query = {};

if (cursor) {

  query._id = { $gt: cursor };

}

const users = await RegisterGet.find(query)
  .sort({ _id: 1 })
  .limit(limit)
  .lean();

  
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
