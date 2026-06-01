Problem First

Imagine your server starts.

Redis is empty.

Redis
 └── Empty

User requests:

GET /products

Flow:

Redis MISS
    │
    ▼
MongoDB
    │
    ▼
Redis SET

First user experiences slow response.

This is called a cold cache.


| Cache Warming                   | Cache Prewarming                  |
| ------------------------------- | --------------------------------- |
| Happens after system is running | Happens before users arrive       |
| Cache fills gradually           | Cache filled in advance           |
| Can be user-driven              | Usually startup/deployment driven |
| First users may see cache miss  | Users see cache hits immediately  |



Real Projects
E-Commerce

Prewarm:

Top 100 Products

Warm:

Recently viewed products
Instagram

Prewarm:

Trending posts
Popular reels

Warm:

User-specific feed
News Website

Prewarm:

Top Headlines
Breaking News

Warm:

Category pages
Interview Answer

What is Cache Warming?

Cache warming is the process of loading
 frequently accessed data into cache so future
  requests are served quickly.

What is Cache Prewarming?

Cache prewarming loads important data into
 cache before users start making requests, often during
  startup or deployment, to avoid cold-cache misses.

Easy Memory Trick
Prewarming
= Fill cache BEFORE users come

Warming
= Fill cache WHILE system is running