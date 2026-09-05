1️⃣ Background Refresh
Meaning

Refresh the cache in the background before/around expiration, without making the user wait.

Example:

TTL = 300 sec

0 sec       → Cache created
250 sec     → Background refresh starts
260 sec     → New data stored
300 sec     → Old expiration avoided

Flow:

User
 │
 ▼
Redis
 │
 ├──► Data available → return
 │
 └──► Background Worker → DB → Redis
Simple idea

User gets data; another process quietly refreshes the cache.

This is particularly useful for your hot key.