Monitoring Redis means tracking performance, memory, connections, replication, and failures in real time so you can detect issues before users do.

In production systems, Redis is monitored at 4 layers:

🧠 1. What do we monitor in Redis?
🔥 Core metrics:
🧠 Memory
used_memory
maxmemory
fragmentation ratio
⚡ Performance
ops/sec (commands per second)
latency
slow queries
🔗 Connections
connected_clients
blocked_clients
🔁 Replication
master/replica sync status
replication lag
💥 Failures
evicted keys
rejected connections
cache misses
⚙️ 2. Built-in Redis monitoring tools
🟢 1. INFO command (MOST IMPORTANT)
redis-cli INFO

Output includes:
# Memory
used_memory:1048576

# Clients
connected_clients:12

# Stats
total_commands_processed:100000
instantaneous_ops_per_sec:1200

🟡 2. INFO sections

You can filter:

INFO memory
INFO stats
INFO replication

🔴 3. MONITOR command (real-time debug)
redis-cli MONITOR


Shows:

SET user:1 "A"
GET user:1


👉 WARNING: only for debugging (slow in production)

🟣 4. SLOWLOG (very important)
redis-cli SLOWLOG GET 10


Shows slow commands:

SET bigkey ... (time: 15ms)

📊 3. External monitoring tools (real production)
🟢 1. Redis Exporter + Prometheus

Most common in companies.

Flow:

Redis → Redis Exporter → Prometheus → Grafana Dashboard

📈 2. Grafana dashboard metrics

You can visualize:

memory usage graph
ops/sec graph
latency spikes
replication lag
🟡 3. RedisInsight (GUI tool)

Official tool:

memory view
key browser
slow log UI
performance graphs
🔵 4. Cloud monitoring (AWS / GCP)

If using managed Redis:

AWS ElastiCache metrics
CPU usage
network throughput
failover events
🔁 4. Replication monitoring

Very important in distributed systems:

Check:

INFO replication


Output:

role:master
connected_slaves:2
slave0:state=online,lag=0


👉 This tells:

replicas are alive
replication delay is 0
⚡ 5. Real-time health checks (production style)

Companies build dashboards for:

✔ Cache hit ratio
hits / (hits + misses)

✔ Latency spikes
p95, p99 latency
✔ Eviction rate
how many keys removed due to memory pressure
🧠 6. Example monitoring system architecture
        Redis Cluster
              ↓
      Redis Exporter
              ↓
        Prometheus
              ↓
         Grafana UI
              ↓
        Alerts (Slack/PagerDuty)

🚨 7. Alerts you MUST set

Production systems alert on:

memory > 80%
replication lag > 1 sec
ops/sec drop
high latency (>10ms)
connection spike
🧠 8. Simple mental model

Think monitoring as:

“Health check system for Redis brain”

Memory = brain capacity
OPS/sec = thinking speed
Replication = backup brain sync
Latency = reaction time
💡 9. One-line interview answer

Redis monitoring involves tracking memory usage, command latency, replication health, and client connections using built-in commands like INFO and SLOWLOG, and external tools like Prometheus and Grafana for production observability.