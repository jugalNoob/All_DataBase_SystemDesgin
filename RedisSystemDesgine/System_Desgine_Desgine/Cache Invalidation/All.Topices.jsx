Easy Memory Trick
TTL
= Time-based delete

Event-Based
= Update DB → Delete Cache

Distributed
= Delete cache on all servers

Outbox
= Reliable delete after crashes

Tag-Based
= Delete a group of related caches
What companies commonly use
Startup CRUD API
   → TTL + Event-Based

E-Commerce
   → Event-Based + Tag-Based

Microservices
   → Distributed Invalidation

Banking / Payments
   → Outbox + Cache Invalidation

Instagram / YouTube Feed
   → TTL + SWR + Background Refresh