Perfect 🔥
Let’s add Total Count Optimization properly inside a production-ready Node.js + MongoDB + Redis API.

I’ll show you:

✅ Cursor pagination

✅ hasMore (no heavy count query)

✅ Redis cached total (only when needed)

✅ HATEOAS links

✅ Scalable design for 20k+ users

🎯 Goal

Avoid this ❌:

const total = await User.countDocuments(query);


We will instead:

Use limit + 1 to detect hasMore

Cache total in Redis (optional)

Return optimized response

🚀 Production-Ready Optimized Controller
import User from "../models/User.js";
import redis from "../config/redis.js";

export const getUsers = async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const cursor = req.query.cursor;

    // 🔹 Build Query
    const query = cursor
      ? { _id: { $gt: cursor } }
      : {};

    // 🔹 Fetch limit + 1 (to check hasMore)
    const users = await User.find(query)
      .sort({ _id: 1 })
      .limit(limit + 1)
      .lean();

    // 🔹 Detect hasMore
    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop(); // remove extra record
    }

    // 🔹 Next Cursor
    const nextCursor =
      users.length > 0 ? users[users.length - 1]._id : null;

    // 🔹 Optional: Get total count from Redis cache
    let total = await redis.get("users:count");

    if (!total) {
      total = await User.estimatedDocumentCount(); // faster than countDocuments
      await redis.set("users:count", total, "EX", 300); // cache 5 min
    }

    // 🔹 HATEOAS Links
    const baseUrl = `${req.protocol}://${req.get("host")}${req.path}`;

    const response = {
      data: users,
      meta: {
        total: Number(total),
        hasMore,
        nextCursor
      },
      links: {
        self: cursor
          ? `${baseUrl}?cursor=${cursor}&limit=${limit}`
          : `${baseUrl}?limit=${limit}`,
        next: hasMore
          ? `${baseUrl}?cursor=${nextCursor}&limit=${limit}`
          : null
      }
    };

    res.status(200).json(response);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

🔥 What We Optimized
1️⃣ No Heavy countDocuments() Per Request

We use:

limit + 1


to detect hasMore

This avoids double DB query.

2️⃣ Fast Count Using estimatedDocumentCount()

Much faster than:

countDocuments()

3️⃣ Redis Count Cache
await redis.set("users:count", total, "EX", 300);


Now:

DB hit only once per 5 minutes

Not every request

4️⃣ HATEOAS Added

Client does NOT build next URL.

Server controls navigation.

🧠 Why This Is Production-Level?

Because:

Only 1 DB query for data

Count cached

Index used on _id

Cursor-based pagination

Infinite scroll ready

Redis reduces DB pressure

Scalable to 100k+ users

🔥 Even More Scalable (Advanced)

If you use Kafka + Outbox pattern:

When new user inserted:

await redis.incr("users:count");


When deleted:

await redis.decr("users:count");


Now total count becomes O(1) instant lookup 🚀

📊 Final Architecture Flow

Client → Nginx → Node Cluster →
Redis (L1 count + cache) →
MongoDB (indexed query)

This is how scalable systems work.

🏆 Interview-Level Explanation

If interviewer asks:

How did you optimize pagination and total count?

You answer:

"I used cursor-based pagination with limit+1 to avoid countDocuments. For total count, I cache estimated count in Redis and update via event-driven writes."

🔥 That’s senior backend answer.