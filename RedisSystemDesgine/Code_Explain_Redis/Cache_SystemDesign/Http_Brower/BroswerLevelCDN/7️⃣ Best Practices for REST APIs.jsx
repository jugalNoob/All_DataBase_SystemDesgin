🔹 7️⃣ Best Practices for REST APIs

Cache GET requests only

POST/PUT/DELETE usually mutate state → don’t cache

Use short TTL for dynamic content

30–60 seconds is typical for product lists, dashboards

Use stale-while-revalidate

Prevent spikes when cache expires

Use s-maxage for CDNs

Separate browser vs edge caching rules

Set ETag or Last-Modified

Enables conditional GETs and revalidation