Project: Trending Search Keywords

When users search:

Node.js
MongoDB
Redis
Kafka
Node.js
Redis
Node.js

We want:

Node.js → 3
Redis   → 2
MongoDB → 1
Kafka   → 1

and show:

Top Trending Searches
1. Node.js
2. Redis
3. MongoDB
Architecture
User Search
     │
     ▼
POST /search
     │
     ▼
Redis ZINCRBY
     │
     ▼
Sorted Set

search_trends

Node.js  => 3
Redis    => 2
MongoDB  => 1
Kafka    => 1
Install
npm install express redis
Redis Connection
import { createClient } from "redis";

export const redis = createClient();

await redis.connect();

console.log("Redis Connected");
Search API

Every search increments score.

app.post("/search", async (req, res) => {

    const { keyword } = req.body;

    await redis.zIncrBy(
        "search_trends",
        1,
        keyword
    );

    res.json({
        message: "Search Count Updated"
    });

});
Example

User searches:

{
  "keyword":"Node.js"
}

Redis:

search_trends

Node.js => 1

Again:

{
  "keyword":"Node.js"
}

Redis:

search_trends

Node.js => 2
Get Trending Searches
app.get("/trending", async (req, res) => {

    const data = await redis.zRange(
        "search_trends",
        0,
        9,
        {
            REV: true
        }
    );

    res.json(data);

});

Output:

[
  "Node.js",
  "Redis",
  "MongoDB"
]
Get Score
app.get("/score/:keyword", async (req, res) => {

    const score = await redis.zScore(
        "search_trends",
        req.params.keyword
    );

    res.json({
        keyword: req.params.keyword,
        score
    });

});

Output:

{
  "keyword":"Node.js",
  "score":"15"
}
Advanced Version (Interview Level)

Store searches in MongoDB:

{
   keyword:"Node.js",
   searchedAt:new Date()
}

Then update Redis:

await redis.zIncrBy(
   "search_trends",
   1,
   keyword
);

Flow:

User Search
     │
     ▼
Node API
     │
     ├── MongoDB
     │
     └── Redis ZINCRBY
               │
               ▼
      Trending Ranking
Scalable Architecture (50k Requests/Min)
Client
   │
   ▼
Load Balancer
   │
   ▼
Node.js Cluster
   │
   ▼
Redis ZINCRBY
   │
   ▼
Sorted Set

search_trends

Redis handles ranking in memory, so getting the top 10 trending searches is approximately O(log N) for updates and very fast for reads, avoiding expensive MongoDB aggregation queries.

Interview Answer

If asked:

"Where would you use Redis Sorted Sets?"

Answer:

1. Leaderboards
2. Trending Searches
3. Most Active Users
4. Product Rankings
5. Top Viewed Videos
6. Top Selling Products
7. Rate Limiting by Score
8. Real-Time Analytics

This "Trending Search System" is one of the simplest and most realistic backend projects to demonstrate practical use of ZADD/ZINCRBY.