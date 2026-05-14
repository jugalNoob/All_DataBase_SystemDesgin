1️⃣ GET API Cache Flow & Prewarming Timeline
Time: 8:50 AM
       ┌───────────────┐
       │ Prewarm Job    │
       │ (Cron)         │
       └───────┬───────┘
               │
               ▼
       ┌───────────────┐
       │ MongoDB DB     │
       │ fetch hot data │
       └───────┬───────┘
               │
       ┌───────▼────────┐
       │ Redis (L2)     │  ← Cache key: students:list:vN
       └───────┬────────┘
               │
       ┌───────▼────────┐
       │ Node L1 Cache  │  ← TTL 60s, in-memory
       └───────────────┘


What happens here:

Cron runs 8:50 AM, fetches popular queries from DB.

Writes data into Redis and L1 → prewarming complete.

By 9:00 AM, first users hit the API → instant cache hits.

2️⃣ GET API Request Flow (9:00 AM Spike)
User → GET /get?country=japan&page=1&limit=10
       │
       ▼
   ┌───────────────┐
   │ L1 Cache      │  ← Hit! <1ms
   └───────┬───────┘
           │ Miss?
           ▼
   ┌───────────────┐
   │ Redis (L2)    │  ← Hit! ~1–2ms
   └───────┬───────┘
           │ Miss?
           ▼
   ┌───────────────┐
   │ MongoDB DB     │  ← Only if prewarm missed (~5–50ms)
   └───────────────┘
           │
           ▼
       Response

3️⃣ Key Features in the Flow



| Step              | Purpose / Effect                                     | Approx. Time |
| ----------------- | ---------------------------------------------------- | ------------ |
| L1 Cache Hit      | Immediate memory access                              | <1 ms        |
| Redis Hit         | Distributed cache across servers                     | 1–2 ms       |
| MongoDB Query     | Only if cache miss                                   | 5–50 ms      |
| Prewarming (Cron) | Fetch popular data & fill cache before traffic spike | ~50 ms/item  |
| ETag Check        | 304 Not Modified → saves bandwidth                   | <1 ms        |
| Gzip Compression  | Reduce payload size                                  | 1–5 ms       |





4️⃣ Daily Prewarming Strategy

8:50 AM: Cron job runs → fills L1 + Redis.

9:00 AM: Traffic spike → users experience instant responses.

After POST/PUT: Version increments → old cache ignored, new data cached.

Benefit: Handles thousands of concurrent GET requests with minimal DB load.

5️⃣ Visualization Summary
8:50 AM       9:00 AM
Cron Job      Traffic Spike
 ─────────────►
MongoDB fetch
 ─────────────►
Redis L2 prewarm
 ─────────────►
L1 Cache prewarm
 ─────────────► Users hit GET API
L1 Cache hit <1ms
Redis hit ~1-2ms
DB rarely hit ~5-50ms
ETag + gzip applied
Response sent instantly
