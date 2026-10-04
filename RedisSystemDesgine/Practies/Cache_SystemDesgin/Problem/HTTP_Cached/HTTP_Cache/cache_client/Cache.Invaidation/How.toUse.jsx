Yes. HTTP caching also has cache invalidation, but it works differently from Redis.

In Redis, you often do:

await redis.del(`user:${id}`);

or

await redis.expire(`user:${id}`, 300);

You directly remove or update the cache.

HTTP Cache Invalidation Methods
1. Short TTL (max-age)
Cache-Control: public, max-age=60

After 60 seconds:

Cache Expired
    │
    ▼
Request Server Again

This is the simplest form of invalidation.

2. ETag (Recommended)

Server returns:

ETag: "v1-user-profile"

Browser stores:

Profile Data
ETag = v1-user-profile

Next request:

If-None-Match: "v1-user-profile"

Server checks:

Data changed?

If no:

304 Not Modified

If yes:

200 OK
ETag: "v2-user-profile"

This is cache revalidation.

3. Last-Modified

Server:

Last-Modified: Tue, 27 May 2026 10:00:00 GMT

Browser later sends:

If-Modified-Since: Tue, 27 May 2026 10:00:00 GMT

Server responds:

304 Not Modified

or

200 OK
4. Versioned URLs (Very Common)

Suppose:

app.js

is cached for 1 year.

After deployment:

app.v2.js

or

app.js?v=2

The URL changes, so the browser treats it as a new file.

Example:

<script src="/app.js?v=5"></script>

This is one of the most common invalidation strategies for frontend assets.

5. no-cache
Cache-Control: no-cache

Browser can store the response but must ask the server before using it.

This ensures users don't use stale data.

Redis vs HTTP Cache Invalidation


| Redis                  | HTTP Cache             |
| ---------------------- | ---------------------- |
| `DEL key`              | Change URL version     |
| `EXPIRE 60`            | `max-age=60`           |
| Update cache manually  | ETag / Last-Modified   |
| Application-controlled | Browser/CDN-controlled |
