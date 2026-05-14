Perfect 🔥
Now we make your cursor pagination bi-directional:

✅ Next page
✅ Previous page
✅ No skip
✅ Fully indexed
✅ Still simple

🧠 Problem

Basic cursor only supports:

GET /users?cursor=abc123


This only moves forward ($gt).

Now we will support:

GET /users?cursor=abc123&direction=prev

🔥 Updated Code (Next + Previous Cursor)
app.get("/users", async (req, res) => {
  try {
    const baseQuery = buildStudentQuery(req.query);

    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const cursor = req.query.cursor;
    const direction = req.query.direction || "next"; // next | prev

    let query = { ...baseQuery };
    let sortOrder = 1; // ascending default

    // 🔹 If cursor exists
    if (cursor) {
      if (direction === "prev") {
        query._id = { $lt: cursor };
        sortOrder = -1; // reverse order
      } else {
        query._id = { $gt: cursor };
        sortOrder = 1;
      }
    }

    console.time("start");

    let users = await RegisterGet.find(query)
      .sort({ _id: sortOrder })
      .limit(limit + 1)
      .lean();

    console.timeEnd("start");

    // 🔥 Detect more records
    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop();
    }

    // 🔹 If prev, reverse results back
    if (direction === "prev") {
      users = users.reverse();
    }

    // 🔥 Set cursors
    const nextCursor =
      users.length > 0 ? users[users.length - 1]._id : null;

    const prevCursor =
      users.length > 0 ? users[0]._id : null;

    res.json({
      limit,
      direction,
      hasMore,
      nextCursor,
      prevCursor,
      data: users
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

🚀 How Client Uses It
First Page
GET /users?limit=5

Next Page
GET /users?cursor=65ab21cd&direction=next&limit=5

Previous Page
GET /users?cursor=65ab21cd&direction=prev&limit=5

🔥 Why We Reverse For Prev?

For previous:

We query using $lt

Sort descending

Then reverse results

So client still sees ascending order

This keeps response consistent.

📊 Final Features


| Feature         | Supported |
| --------------- | --------- |
| Next Page       | ✅         |
| Previous Page   | ✅         |
| Indexed Query   | ✅         |
| No Skip         | ✅         |
| Infinite Scroll | ✅         |
| Large Data Safe | ✅         |


| Feature         | Supported |
| --------------- | --------- |
| Next Page       | ✅         |
| Previous Page   | ✅         |
| Indexed Query   | ✅         |
| No Skip         | ✅         |
| Infinite Scroll | ✅         |
| Large Data Safe | ✅         |

🎯 This Is How Big Platforms Do It

Bi-directional cursor pagination is used in feed-style systems like:

Facebook

Instagram

Twitter

🧠 Interview Answer

If interviewer asks:

How do you implement previous page in cursor pagination?

You say:

"I use $lt for previous direction, reverse sort order, fetch limit+1, then reverse results before sending response."

🔥 That’s senior-level backend answer.

If you want next:

🔥 Add HATEOAS links to this bi-directional version

🔥 Add Redis caching

🔥 Add total count optimization

🔥 Make it production-level for 100k users

Tell me which level 😄