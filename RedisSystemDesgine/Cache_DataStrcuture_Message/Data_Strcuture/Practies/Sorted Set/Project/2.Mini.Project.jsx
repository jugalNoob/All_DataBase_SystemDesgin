Let's build the smallest real-life ZADD project that a backend developer might actually use.

Real-Life Project: Top Viewed Articles

Imagine a blog website.

Users open articles:

/article/nodejs
/article/redis
/article/nodejs
/article/kafka
/article/nodejs

We want to know:

NodeJS Article = 3 views
Redis Article  = 1 view
Kafka Article  = 1 view

and show:

🔥 Top Articles Today

1. NodeJS
2. Redis
3. Kafka
Redis

Store rankings in a Sorted Set.

Key: article_views

NodeJS -> 3
Redis  -> 1
Kafka  -> 1
Add View Count

When a user opens an article:

import { createClient } from "redis";

const redis = createClient();

await redis.connect();

await redis.zIncrBy(
    "article_views",
    1,
    "NodeJS"
);
What happens?

Before:

NodeJS -> 2

After:

NodeJS -> 3

Redis automatically sorts by score.

Get Top 3 Articles
const topArticles = await redis.zRange(
    "article_views",
    0,
    2,
    { REV: true }
);

console.log(topArticles);

Output:

["NodeJS", "Redis", "Kafka"]
Express API
POST View
app.post("/view/:article", async (req, res) => {

    await redis.zIncrBy(
        "article_views",
        1,
        req.params.article
    );

    res.send("View Count Updated");
});

Call:

POST /view/nodejs
POST /view/nodejs
POST /view/redis
GET Trending
app.get("/trending", async (req, res) => {

    const data = await redis.zRange(
        "article_views",
        0,
        9,
        { REV: true }
    );

    res.json(data);
});

Output:

[
  "nodejs",
  "redis"
]
Why Not MongoDB?

Without Redis:

db.articles.aggregate([
  {
    $sort: {
      views: -1
    }
  }
])

For millions of articles, sorting repeatedly becomes expensive.

With Redis:

Read from RAM
Already Sorted
O(log N) update

Much faster.

Interview Explanation
User opens article
       │
       ▼
Node.js API
       │
       ▼
Redis ZINCRBY
       │
       ▼
Sorted Set

article_views

NodeJS => 100
Redis  => 80
Kafka  => 50
       │
       ▼
GET /trending
       │
       ▼
Top Articles