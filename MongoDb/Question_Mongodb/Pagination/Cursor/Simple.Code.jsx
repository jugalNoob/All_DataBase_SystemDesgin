Cursor

Perfect 👍
You want simple cursor pagination (no page, no skip, no complex logic).

Let’s convert your old offset API into a clean, simple cursor-based version.

🔥 Simple Cursor Pagination Version
app.get("/users", async (req, res) => {
  try {
    const query = buildStudentQuery(req.query);

    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const cursor = req.query.cursor;

    // 🔹 If cursor exists, modify query
    if (cursor) {
      query._id = { $gt: cursor };
    }

    console.time("start");

    const users = await RegisterGet.find(query)
      .sort({ _id: 1 })   // Important for cursor
      .limit(limit + 1)   // fetch extra to detect next page
      .lean();

    console.timeEnd("start");

    // 🔥 Detect if more data exists
    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop(); // remove extra record
    }

    // 🔥 Get next cursor
    const nextCursor =
      users.length > 0 ? users[users.length - 1]._id : null;

    res.json({
      limit,
      hasMore,
      nextCursor,
      data: users
    });

    console.log("FINAL MONGO QUERY:", JSON.stringify(query, null, 2));

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

🚀 How Client Uses This
First request:
GET /users?limit=10


Response:

{
  "limit": 10,
  "hasMore": true,
  "nextCursor": "65ab21cd",
  "data": [...]
}

Next request:
GET /users?cursor=65ab21cd&limit=10


That’s it. No page. No skip.

🔥 Why This Is Better Than Offset

| Offset                            | Cursor              |
| --------------------------------- | ------------------- |
| Uses skip (slow)                  | Uses index (fast)   |
| Page number                       | Last ID             |
| Bad for large data                | Good for large data |
| Inconsistent if new data inserted | Stable              |




🔥 Very Important

MongoDB already has index on _id, so this is fast.

If sorting by createdAt, add index:

db.registergets.createIndex({ createdAt: 1 })

🧠 Interview-Level Answer

If interviewer asks:

Why cursor pagination?

You say:

"I use cursor pagination to avoid skip scans. It leverages indexed sorting and improves performance on large datasets."

🔥 That’s strong backend thinking.