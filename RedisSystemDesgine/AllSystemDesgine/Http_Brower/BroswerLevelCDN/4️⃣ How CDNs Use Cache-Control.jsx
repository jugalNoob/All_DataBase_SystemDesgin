🟢 4️⃣ How CDNs Use Cache-Control

CDNs like Cloudflare, Fastly, or AWS CloudFront:

CDN edge receives first request → cache miss

CDN fetches from origin, caches response per Cache-Control

Subsequent requests for same URL → cache hit served from edge, no origin request

Example:

Cache-Control: public, max-age=60, stale-while-revalidate=30

CDN serves cached response up to 60s

After 60s, edge can serve stale while fetching fresh from origin

Reduces spikes of traffic to origin during cache refresh