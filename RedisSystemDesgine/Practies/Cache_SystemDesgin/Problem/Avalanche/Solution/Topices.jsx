Cache Avalanche
Many keys expire together
Jitter + Warming + SWR
Cache Avalanche
      │
      ├── Random TTL / TTL Jitter ⭐⭐⭐⭐⭐
      ├── Cache Warming ⭐⭐⭐⭐
      ├── SWR ⭐⭐⭐⭐
      └── Background Refresh ⭐⭐⭐⭐

If failures cause retries:
      │
      └── Exponential Backoff + Jitter ⭐⭐⭐⭐

      

| Technique                   | Main purpose                                    |
| --------------------------- | ----------------------------------------------- |
| **Random TTL / TTL Jitter** | Prevent cache keys from expiring simultaneously |
| **Exponential Backoff**     | Increase delay between retries                  |
| **Backoff + Jitter**        | Prevent synchronized retries                    |
| **SWR**                     | Serve stale data while refreshing               |
| **Cache Warming**           | Populate cache before traffic arrives           |
| **Distributed Lock**        | Allow one process to rebuild cache              |


