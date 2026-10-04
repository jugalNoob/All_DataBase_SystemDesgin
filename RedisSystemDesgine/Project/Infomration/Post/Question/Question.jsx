If you use Write-Through:

Write
 │
 ├──► MongoDB
 │
 └──► Redis

Redis gets filled with data that may never be requested.

With Write-Around:

Write
 │
 └──► MongoDB

Redis doesn't get filled unnecessarily.

So:

Write-Around avoids polluting the cache with data that may not be read soon.

Compare all 3
1. Write-Through
WRITE
  │
  ├──► MongoDB
  │
  └──► Redis

Write DB + Cache immediately.

2. Write-Behind
WRITE
  │
  ▼
Redis / Queue
  │
  ▼
Response
  │
  ▼
Worker
  │
  ▼
MongoDB

Write cache first, database later.

3. Write-Around
WRITE
  │
  ▼
MongoDB
  │
  X
Redis

Write database only.

Very easy memory trick

Remember:

WRITE-THROUGH
     ↓
DB + Cache


WRITE-BEHIND
     ↓
Cache → DB later


WRITE-AROUND
     ↓
DB
 ↓
Skip Cache
One important point

Write-Around does not mean "never use Redis."

It means:

WRITE → skip cache
READ  → cache can still be used