🟠 Level 3 – Advanced Patterns


❓ What is Stale-While-Revalidate (SWR)?

User gets stale data immediately, system updates in background

✅ Flow:

Cache expired

Return old data

Async refresh

🔥 Best for:

High availability systems



❓ What is Cache Prewarming?

Load cache before traffic arrives

Types:

Startup warming
Scheduled (cron)
Predictive



❓ What is Cache Invalidation?

Updating or deleting stale cache

💥 Hardest problem in system design

Techniques:

TTL-based
Event-based (Kafka)
Manual invalidation


❓ Explain Event-driven Cache Invalidation

DB updated

Event published (Kafka)

Consumers invalidate cache