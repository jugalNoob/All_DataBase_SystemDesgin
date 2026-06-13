Interview Answer (Simple)

"How do you monitor Redis memory?"

INFO memory → total memory usage.
MEMORY USAGE key → memory of a specific key.
redis-cli --bigkeys → find large keys.
MEMORY STATS → detailed memory statistics.
Monitor evicted_keys and used_memory in production dashboards like Redis Insight, Prometheus, or Grafana.

For a Node.js + Redis production system, INFO memory, --bigkeys, and Grafana/Prometheus monitoring are the most commonly used approaches.




Essential Redis Memory Monitoring


1.INFO memory

Current memory usage
Peak memory usage
Memory limit


2.INFO stats

evicted_keys
keyspace_hits
keyspace_misses


3.MEMORY USAGE key
Investigate unusually large keys


4.redis-cli --bigkeys
Find memory-heavy keys


Also Monitor Cache Performance
keyspace_hits
keyspace_misses

Example:

hits = 9000
misses = 1000

Cache hit rate:

9000 / (9000 + 1000) = 90%

A high hit rate means Redis is helping your API.

Simple Architecture Explanation
Client
   ↓
Node.js API
   ↓
Check Redis Cache
   ↓
Found? → Return Data
   ↓
Not Found?
   ↓
MongoDB
   ↓
Save to Redis
   ↓
Return Data
What I Would Say in an Interview

"For a REST API with Redis caching, I monitor memory using INFO memory, track evictions with INFO stats, check cache hit/miss rates, and use MEMORY USAGE or --bigkeys when investigating memory issues. In production I would expose these metrics to Prometheus and Grafana for dashboards and alerts."