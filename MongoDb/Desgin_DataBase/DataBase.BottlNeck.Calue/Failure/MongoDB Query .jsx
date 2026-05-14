
🧠 FINAL UPDATED TABLE (PERFECT VERSION)
--------------------------------------------------------------
Component         Strategy
--------------------------------------------------------------
Redis             Fallback + Circuit Breaker + Local Cache
Kafka             Retry + DLQ + DB fallback
Elasticsearch     Degrade + Reindex later
Cassandra         Replication + Cache fallback 
MongoDB Query     CircuitBreaker + Retry + Timeout
MongoDB Infra     Replica Set + Retry + Read Fallback 
Node.js API       RateLimit + Bulkhead + Timeout + CB + Degrade
BullMQ            Retry + Backoff + Dead Jobs Handling
--------------------------------------------------------------



2. ⚡ Retry Storm (API + MongoDB overload)

Scenario: