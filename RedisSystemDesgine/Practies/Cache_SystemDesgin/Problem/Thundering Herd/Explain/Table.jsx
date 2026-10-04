| Technique                           | Purpose                                                             |
| ----------------------------------- | ------------------------------------------------------------------- |
| Cache Lock (Mutex/Distributed Lock) | Ensures only one request rebuilds the cache                         |
| Random TTL (Jitter)                 | Prevents many cache keys from expiring at the same time             |
| Stale-While-Revalidate              | Serve stale data while refreshing in the background                 |
| Background Refresh                  | Refresh cache before expiration                                     |
| Request Coalescing                  | Merge identical concurrent requests into a single backend operation |


In large-scale systems

Companies such as Netflix, Amazon, Google, Meta, and Uber commonly combine multiple techniques. A typical flow is:

Check Redis.
On a cache miss, acquire a distributed lock.
One request fetches from the database and updates Redis.
Other requests wait briefly or receive stale cached data.
Add random TTLs to avoid synchronized expirations.
Refresh popular cache entries in the background.

Using these patterns together prevents the thundering herd problem, protects the database from traffic spikes, and keeps response times low even under heavy load.