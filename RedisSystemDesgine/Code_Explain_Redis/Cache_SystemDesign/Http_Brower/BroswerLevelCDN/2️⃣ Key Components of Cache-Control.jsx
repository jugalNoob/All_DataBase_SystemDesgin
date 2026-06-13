
A typical example:

Cache-Control: public, max-age=60, stale-while-revalidate=30

Explanation
Directive Meaning Applies to

public Response can be cached by any cache (browser, CDN, proxy) CDN + Browser

private Response only cached in browser, not shared caches Browser only

no-cache Response must be validated with origin before serving Browser/CDN

no-store Do not cache at all All caches

max-age=60 Cache is fresh for 60 seconds Browser/CDN

s-maxage=120 Shared caches (CDNs) can store for 120s, overrides max-age CDN

stale-while-revalidate=30 Serve stale content for 30s while fetching fresh from origin CDN/Proxy

stale-if-error=60 Serve stale content for 60s if origin is unavailable CDN/Proxy