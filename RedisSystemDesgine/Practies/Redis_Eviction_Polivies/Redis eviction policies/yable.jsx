| Project                          | Good choice            |
| -------------------------------- | ---------------------- |
| REST API response cache          | `allkeys-lru`          |
| MongoDB user/product cache       | `allkeys-lru`          |
| Very popular products/content    | `allkeys-lfu`          |
| OTP                              | TTL                    |
| Login/session temporary data     | TTL                    |
| Rate limiter                     | TTL + counter          |
| AI semantic cache                | TTL + LRU              |
| AI frequently repeated questions | LFU can be useful      |
| Distributed lock                 | Short TTL              |
| Permanent important data         | Don't rely on eviction |
