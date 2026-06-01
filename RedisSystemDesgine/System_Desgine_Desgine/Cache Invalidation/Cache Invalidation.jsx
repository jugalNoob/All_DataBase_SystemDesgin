
Cache Invalidation

✅ TTL

✅ Event-Based Invalidation

✅ Distributed Invalidation

✅ Outbox + Cache Invalidation

✅ Tag-Based Invalidation



Cache Invalidation

Cache invalidation means:

Data changes in Database
        │
        ▼
Old data still in Redis
        │
        ▼
Wrong response

So whenever data changes, we must update or remove cache.




Which One Should I Use?
User Profile System
TTL
❌ Not enough

Event Invalidation
✅ Best
E-Commerce
TTL
✅

Event Invalidation
✅

Tag-Based
✅

Example:

Product Updated
      │
      ▼
Delete Product Cache

Delete Category Cache

Delete Search Cache
Instagram Feed
TTL
✅

SWR
✅

Background Refresh
✅

Usually no event invalidation.

Feeds can be slightly stale.

Banking System
TTL
❌

Event Invalidation
✅

Outbox
✅ Must Have

Balance must be accurate.

Inventory System
TTL
❌

Event-Based
✅

Outbox
✅

Stock count cannot be stale.

Interview Answer Table

