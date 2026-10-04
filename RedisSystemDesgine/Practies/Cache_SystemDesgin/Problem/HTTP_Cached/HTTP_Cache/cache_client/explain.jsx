Think of browser cache like a local storage box in the user's browser.

When a user visits your website:

Browser
   │
   ▼
Server
   │
   ▼
HTML / CSS / JS / Images

The browser can save these files locally so it doesn't need to download them again.






1. max-age=30


Cache-Control: max-age=30

Meaning:

"Browser, keep this response for 30 seconds."

First Request
Browser ──► Server
              │
              ▼
          data + max-age=30

Browser stores:

Cache
 └── data (expires in 30s)
Within 30 Seconds

User refreshes page:

Browser
   │
   ▼
Cache

No server call.

Response comes directly from browser cache.

Faster and saves bandwidth.

After 30 Seconds
31 seconds passed

Cache becomes stale.

Browser asks server again:

Browser ──► Server






Easy Interview Example
CSS File
Cache-Control: public,max-age=86400
User opens site
Day 1 → Download CSS
Day 1 Refresh → Use cache
Day 1 Refresh → Use cache

Only one network request.

Dashboard API
Cache-Control: private,max-age=30
User opens dashboard
Browser caches for 30 sec
Refresh within 30 sec
Use cached response
Bank Balance API
Cache-Control: no-store
Every refresh
     │
     ▼
Server call

Always gets the latest balance.

One-Line Memory Trick


| Directive    | Easy Meaning                         |
| ------------ | ------------------------------------ |
| `public`     | Everyone can cache                   |
| `private`    | Only my browser can cache            |
| `max-age=30` | Use cache for 30 seconds             |
| `no-cache`   | Check with server before using cache |
| `no-store`   | Never save the response              |
