1️⃣ HTTP Cache & Browser-Side Caching

What is browser-side caching and why is it important?

Explain the difference between Cache-Control: no-cache and no-store.

What is Cache-Control: immutable and when would you use it?

Difference between public and private cache directives.

What is the Thundering Herd problem and how can caching help?

How does a browser decide whether to serve a cached response or make a network request?

What is the difference between Expires and Cache-Control: max-age?

Explain Pragma: no-cache. Is it still relevant?

How does CDN caching differ from browser caching?

How do you debug caching issues in the browser?

2️⃣ ETag & Conditional Requests

What is an ETag? How does it help with caching?

Difference between strong ETag and weak ETag.

Explain the flow of a conditional GET request using If-None-Match.

When should you use ETag vs Last-Modified?

How do ETags interact with CDNs and reverse proxies?

How can ETag help implement optimistic concurrency control?

What happens if multiple clients send requests with different ETags for the same resource?

3️⃣ Idempotency & Reliability

What does idempotent mean in HTTP methods? Give examples.

Explain how idempotency can prevent duplicate POST requests.

Difference between idempotency, locking, and queues.

How would you implement idempotent POST in Node.js?

What headers can help enforce idempotency (e.g., Idempotency-Key)?

How does idempotency relate to caching GET requests?

4️⃣ Observability & X-Request-ID

What is X-Request-ID and why is it important?

How does X-Request-ID help with debugging distributed systems?

If a cached response is returned, does X-Request-ID still get logged? Why/why not?

How can you implement request tracing in Node.js with cached responses?

5️⃣ Advanced / System Design Questions

How would you design a system to serve static assets to millions of users efficiently?

How would you prevent the Thundering Herd problem on high-traffic endpoints?

Compare using ETag vs versioning query parameters for cache invalidation.

How would you design a browser + CDN + backend caching strategy?

Explain a real-world scenario where caching can break your application.

💡 Tips for Interview Answers

Always mention browser, CDN, and server layers.

Give examples with Node.js headers (Cache-Control, ETag, etc.).

Explain trade-offs (e.g., strong vs weak ETag, public vs private cache).

Include observability (X-Request-ID, logs, tracing).

Link caching to performance, scalability, and reliability.