| Failure Pattern   | MongoDB       | Redis                                               |
| ----------------- | ------------- | --------------------------------------------------- |
| Retry             | ✅             | ✅                                                   |
| Circuit Breaker   | ✅             | ✅                                                   |
| Failover          | ✅ Replica Set | ✅ Sentinel/Cluster                                  |
| Graceful Shutdown | ✅             | ✅                                                   |
| Fallback          | ✅ Sometimes   | ⭐ Very important for cache                          |
| Bulk Write        | ✅             | ❌ Different commands/pipelines                      |
| Transaction       | ✅             | ✅ Redis transactions/MULTI, but different semantics |
| Sharding          | ✅             | ✅ Redis Cluster                                     |
| Connection Pool   | ✅             | ✅                                                   |
