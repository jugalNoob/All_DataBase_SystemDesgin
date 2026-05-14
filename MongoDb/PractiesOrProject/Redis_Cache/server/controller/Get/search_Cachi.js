Redis + Search API caching (real production pattern)



🔥 1. First Reality Check (Important)

If you cache search results like this blindly:

search:iphone → results


❌ Problem:

Different filters? Wrong data
Pagination? Broken
Sorting? Inconsistent

👉 So cache must represent the full query state

🧠 2. Correct Cache Key Design (CORE IDEA)
✅ Full Query-Based Key
const cacheKey = `search:${q}:${page}:${limit}:${sort}:${category}:${minPrice}:${maxPrice}`;

🔥 Example
search:iphone:1:10:price_desc:mobile:10000:80000


👉 Now every unique query → unique cache

⚙️ 3. Production Flow (Cache-Aside Pattern)

This is what companies actually use.

✅ Step-by-Step Flow
1. Request comes
2. Generate cache key
3. Check Redis
   → HIT → return
   → MISS → go to DB
4. Store in Redis
5. Return response

💻 4. Real Node.js Implementation
export const searchProducts = async (req, res) => {
  try {
    const {
      q = "",
      page = 1,
      limit = 10,
      sort = "newest",
      category,
      minPrice,
      maxPrice
    } = req.query;

    // 1. Build cache key
    const cacheKey = `search:${q}:${page}:${limit}:${sort}:${category || ""}:${minPrice || ""}:${maxPrice || ""}`;

    // 2. Check Redis
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    // 3. Build query
    let query = {};

    if (q) {
      query.$text = { $search: q };
    }

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // 4. Pagination
    const skip = (page - 1) * limit;

    const sortMap = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      newest: { createdAt: -1 }
    };

    // 5. DB query
    const results = await Product.find(query)
      .sort(sortMap[sort])
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    const response = {
      data: results,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / limit)
      }
    };

    // 6. Store in Redis (TTL important)
    await redisClient.set(cacheKey, JSON.stringify(response), {
      EX: 60 // 60 sec cache
    });

    res.json(response);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

⚠️ 5. Real Problems in Production (And Fixes)
❌ Problem 1: Cache Explosion

Too many keys:

search:iphone:1:10
search:iphone:2:10
search:samsung:1:10
...

✅ Solution:
TTL (short: 30–120 sec)
Limit max pages cached (e.g. only page ≤ 5)
❌ Problem 2: Cache Stampede (VERY IMPORTANT)

👉 Many users hit same query when cache expires

1000 requests → DB hit at same time 💥

✅ Solution: Locking (Advanced)
const lockKey = `lock:${cacheKey}`;

const isLocked = await redisClient.set(lockKey, "1", {
  NX: true,
  EX: 5
});

if (!isLocked) {
  // wait or return stale data
}

❌ Problem 3: Stale Data

👉 Product updated but cache still old

✅ Solutions:
1. TTL (basic)
EX: 60 sec

2. Cache Invalidation (hard)

When product updates:

await redisClient.del("search:*") // ❌ bad (too heavy)


👉 Better:

Use tag-based invalidation (advanced)
Or accept slight staleness (most systems do)
❌ Problem 4: Large Payloads

👉 Redis memory blow

✅ Fix:
Store only required fields
.select("name price category")

🔥 6. Advanced Pattern (Real Companies)
✅ Hybrid Approach
Hot queries → Redis
Cold queries → DB

✅ Add Ranking Later
Move to:
Elasticsearch
OpenSearch

Redis only = cache
Search engine = relevance

🧠 7. Interview Killer Summary

If interviewer asks:

👉 “How do you design search caching?”

You say:

I use cache-aside pattern with query-based keys.
Each unique query (filters + pagination + sort) generates a unique cache key.

On request:
1. Check Redis
2. If hit → return
3. If miss → fetch from DB
4. Store with TTL

To handle scale:
- Limit cached pages
- Use short TTL
- Handle cache stampede with locking
- Accept eventual consistency or use selective invalidation

🚀 If You Want Next Level (Highly Recommended)

I can take you deeper into:

🔥 
Cursor-based pagination + cache (Instagram style)
🔥 
Elasticsearch architecture (real search engine)
🔥 
Redis cluster + sharding
🔥 
Query ranking (relevance scoring)

Just say:
👉 "design google-level search system"