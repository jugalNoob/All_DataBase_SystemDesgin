2. Your current system vs missing topics

You already have:

                    CACHE SYSTEM
                         │
        ┌────────────────┼────────────────┐
        │                │                │
     Problems         Patterns         Protection
        │                │                │
 Penetration        Write-Through     Distributed Lock
 Avalanche          Write-Behind      Redlock
 Breakdown          Write-Around      Jitter
 Thundering Herd    SWR               Circuit Breaker
                    Cache Warming     Retry
                    Prewarming        Failover

You also have:

HTTP Cache
ETag
Redis ETag
SWR
Cache Invalidation
Outbox
Background Refresh
Cache Warming
Rate Limiting
Redis Counters
L1/L2
Distributed Lock
Redlock
Jitter
Idempotency
In-flight Deduplication

That's already a very good system-design cache collection.