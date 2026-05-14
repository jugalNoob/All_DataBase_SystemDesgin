🟤 Level 7 – Real Architecture Questions
❓ Design a scalable cache system

✅ Layers:

Browser cache
CDN
Redis
DB
❓ How to handle 1M requests on same key?

✅ Answer:

Use SWR
Add lock
Use replication
Never expire hot keys


❓ How to prevent DB overload?


Cache everything possible


Use batching
Use rate limiting
Use queue (Kafka)
❓ When NOT to use cache?

❌ Frequently changing data
❌ Strong consistency needed
❌ Sensitive data

🧠 Architect-Level Tricky Questions
❓ If Redis + DB both fail?

👉 Return fallback response
👉 Use backup cache
👉 Fail gracefully

❓ How to maintain 99.999% uptime?
Multi-region Redis
Replication
Auto failover
Monitoring
❓ Cache + Kafka combo use case?
Event-driven invalidation
Real-time updates
❓ Idempotency vs Cache vs Lock

| Concept     | Purpose                   |
| ----------- | ------------------------- |
| Idempotency | Prevent duplicate request |
| Cache       | Speed                     |
| Lock        | Prevent race              |


