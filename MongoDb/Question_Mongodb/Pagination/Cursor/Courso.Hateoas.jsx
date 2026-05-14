HATEOAS


Perfect 🔥
Now we’ll add HATEOAS links to your bi-directional cursor pagination.

So your API will return:

✅ self

✅ next

✅ prev

✅ first

Client will NOT manually build URLs.

🚀 Final Version: Cursor + Prev/Next + HATEOAS
app.get("/users", async (req, res) => {
  try {
    const baseQuery = buildStudentQuery(req.query);

    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const cursor = req.query.cursor;
    const direction = req.query.direction || "next";

    let query = { ...baseQuery };
    let sortOrder = 1;

    if (cursor) {
      if (direction === "prev") {
        query._id = { $lt: cursor };
        sortOrder = -1;
      } else {
        query._id = { $gt: cursor };
        sortOrder = 1;
      }
    }

    let users = await RegisterGet.find(query)
      .sort({ _id: sortOrder })
      .limit(limit + 1)
      .lean();

    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop();
    }

    if (direction === "prev") {
      users = users.reverse();
    }

    const nextCursor =
      users.length > 0 ? users[users.length - 1]._id : null;

    const prevCursor =
      users.length > 0 ? users[0]._id : null;

    // 🔥 Build Base URL
    const baseUrl = `${req.protocol}://${req.get("host")}${req.path}`;

    // 🔥 HATEOAS Links
    const links = {
      self: cursor
        ? `${baseUrl}?cursor=${cursor}&direction=${direction}&limit=${limit}`
        : `${baseUrl}?limit=${limit}`,

      next: hasMore && nextCursor
        ? `${baseUrl}?cursor=${nextCursor}&direction=next&limit=${limit}`
        : null,

      prev: cursor && prevCursor
        ? `${baseUrl}?cursor=${prevCursor}&direction=prev&limit=${limit}`
        : null,

      first: `${baseUrl}?limit=${limit}`
    };

    res.json({
      meta: {
        limit,
        hasMore,
        nextCursor,
        prevCursor
      },
      links,
      data: users
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

🔥 Example Response
{
  "meta": {
    "limit": 5,
    "hasMore": true,
    "nextCursor": "65ab2201",
    "prevCursor": "65ab2190"
  },
  "links": {
    "self": "/users?cursor=65ab21cd&direction=next&limit=5",
    "next": "/users?cursor=65ab2201&direction=next&limit=5",
    "prev": "/users?cursor=65ab2190&direction=prev&limit=5",
    "first": "/users?limit=5"
  },
  "data": [...]
}

🔥 What This Achieves
| Feature           | Supported |
| ----------------- | --------- |
| Cursor pagination | ✅         |
| Next page         | ✅         |
| Previous page     | ✅         |
| HATEOAS           | ✅         |
| No skip           | ✅         |
| Scalable          | ✅         |


🧠 Why This Is Proper REST?

Because REST (defined by Roy Fielding) says:

Client should navigate using links provided by the server.

Now your API is:

Loosely coupled

Navigation-driven

Enterprise-ready

Interview strong

🔥 Production-Level Tip

For large-scale systems like:

Facebook

Instagram

Twitter

They combine:

Cursor + hasMore + HATEOAS + caching

If you want next: