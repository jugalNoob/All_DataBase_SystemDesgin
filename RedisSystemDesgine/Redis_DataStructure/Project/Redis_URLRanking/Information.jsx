Got it 👍 — you want a clean design:

👉 Search (GET)
👉 Track using ZSET + Set
👉 Return Top Ranking (Trending API)

Let’s build this simple + real project flow 👇


🏗️ Architecture (Simple)
Client
  ↓
GET /search?q=redis
  ↓
Node API
  ↓
Redis (Set + ZSET)
  ↓
GET /trending → Top URLs



🧠 Redis Data Design
🔹 ZSET (Ranking)
search:ranking

"redis"   → 50
"nodejs"  → 30
"kafka"   → 20

🔹 Set (Anti-Spam)
user:101:searches → {"redis", "nodejs"}


🧩 ASCII Design
        ┌──────────────┐
        │   Client     │
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │  GET /search │
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │   Node API   │
        └──────┬───────┘
        ┌──────▼──────────┐
        │     Redis       │
        │                 │
        │ SET  → user log │
        │ ZSET → ranking  │
        └──────┬──────────┘
               ▼
        GET /trending

⚡ Key Points

✅ GET /search → user search
✅ ZSET → ranking system
✅ Set → prevent duplicates
✅ GET /trending → top queries

🎯 Interview Answer

👉
“We use a GET API for search, Redis ZSET to maintain query rankings, and Set to prevent duplicate counting per user. A separate trending API fetches top queries efficiently.”

🔥 Small Upgrade (Real System)

👉 Add daily trending

search:2026-03-27


👉 Add Kafka for scale

GET /search → Kafka → Consumer → Redis
