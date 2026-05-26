import { buildStudentQuery } from './quaray.js';


app.get("/users", async (req, res) => {
  try {
    const query = buildStudentQuery(req.query);

    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    console.time("users_query");

    // 🔹 Fetch limit + 1 to detect hasMore
    const users = await mongoBreaker.fire({ query, skip, limit: limit + 1 });

    console.timeEnd("users_query");

    // 🔹 Detect if more pages exist
    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop(); // remove extra
    }

    // 🔹 Base URL for HATEOAS
    const baseUrl = `${req.protocol}://${req.get("host")}${req.path}`;

    // 🔹 HATEOAS Links (without totalPages)
    const links = {
      self: `${baseUrl}?page=${page}&limit=${limit}`,
      first: `${baseUrl}?page=1&limit=${limit}`,
      next: hasMore ? `${baseUrl}?page=${page + 1}&limit=${limit}` : null,
      prev: page > 1 ? `${baseUrl}?page=${page - 1}&limit=${limit}` : null
    };

    res.json({
      page,
      limit,
      count: users.length,
      hasMore,
      links,
      data: users
    });

    if (Object.keys(query).length) {
      console.log("Query used:", JSON.stringify(query));
    }

  } catch (err) {
    console.error("❌ Error fetching users:", err.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});
