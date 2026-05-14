🟢 6️⃣ Example Flow Diagram
Client → CDN → Origin API

1. Client requests /products
   ↓
2. CDN miss → forwards to API
   ↓
3. API responds with Cache-Control
   ↓
4. CDN caches response at edge (max-age=60)
   ↓
5. Subsequent requests within 60s → CDN serves cached response
   ↓
6. If cache expires, stale-while-revalidate serves stale while fetching new

Result:

Origin server sees far fewer requests

Users get faster response

Network and CPU load is reduced