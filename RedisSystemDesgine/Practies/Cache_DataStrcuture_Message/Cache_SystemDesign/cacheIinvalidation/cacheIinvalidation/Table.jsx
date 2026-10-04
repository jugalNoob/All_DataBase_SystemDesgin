| Type          | Description                   | Use Case                             |
| ------------- | ----------------------------- | ------------------------------------ |
| Manual        | Delete cache after DB update  | CRUD APIs                            |
| TTL           | Auto-expire after time        | Frequently read, rarely updated data |
| Cache-Aside   | Load into cache on cache miss | Most Node.js applications            |
| Write-Through | Update DB and cache together  | Always-fresh cache                   |
| Write-Behind  | Cache first, DB later         | High-write systems                   |
| Event-Based   | Publish invalidation events   | Distributed systems, microservices   |
| Version-Based | Change cache key version      | Large caches, CDNs                   |
| Tag-Based     | Invalidate a group of keys    | Paginated or categorized data        |
