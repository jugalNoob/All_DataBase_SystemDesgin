🔹 5️⃣ CDN vs Browser Caching Rules

Directive Browser CDN / Proxy

public Cache allowed Cache allowed

private Cache allowed Do NOT cache

no-cache Must revalidate Must revalidate

no-store Do NOT cache Do NOT cache

max-age Cache up to X seconds Cache up to X seconds

s-maxage Ignored Overrides max-age for shared caches

stale-while-revalidate Some modern browsers Supported by most CDNs
