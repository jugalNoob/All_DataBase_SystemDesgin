For your cache system, these are especially important

I would prioritize:

1. Total Keys
2. Used Memory
3. Max Memory
4. Memory Fragmentation
5. Evicted Keys
6. Cache Hit Rate
7. Cache Miss Rate
8. Connected Clients
9. Operations/sec



| Metric                      | Why it matters                                |
| --------------------------- | --------------------------------------------- |
| `dbsize`                    | Total number of keys                          |
| `used_memory`               | Redis memory actually used                    |
| `used_memory_rss`           | RAM allocated by OS                           |
| `maxmemory`                 | Configured memory limit                       |
| `mem_fragmentation_ratio`   | Detect memory fragmentation                   |
| `evicted_keys`              | Keys removed because memory limit was reached |
| `expired_keys`              | Keys removed because TTL expired              |
| `keyspace_hits`             | Cache hits                                    |
| `keyspace_misses`           | Cache misses                                  |
| `connected_clients`         | Number of connected clients                   |
| `blocked_clients`           | Clients waiting on blocking commands          |
| `instantaneous_ops_per_sec` | Redis operations/second                       |
| `total_commands_processed`  | Total commands processed                      |
| `uptime_in_seconds`         | Redis uptime                                  |
