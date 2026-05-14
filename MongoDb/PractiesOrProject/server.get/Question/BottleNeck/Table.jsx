2️⃣ Bottleneck in MongoDB (Common Examples)




| Bottleneck Type | How It Appears in MongoDB                   | Fix / Optimization                       |
| --------------- | ------------------------------------------- | ---------------------------------------- |
| CPU             | Queries take long, high CPU usage           | Use indexes, aggregate less, sharding    |
| RAM             | Indexes don’t fit in RAM → lots of disk I/O | Reduce unused indexes, increase RAM      |
| Disk I/O        | Lots of reads/writes hitting disk           | Use SSDs, reduce full collection scans   |
| Query           | Full collection scan (`COLLSCAN`)           | Add indexes, avoid regex on large fields |
| Network         | High latency in Atlas / cluster             | Use closer cluster, optimize queries     |




| Layer          | Bottleneck Type  | Symptoms                                | Fix / Optimization                                        |
| -------------- | ---------------- | --------------------------------------- | --------------------------------------------------------- |
| Client → Nginx | Network          | Slow response for many concurrent users | Scale Nginx, use caching, compress responses              |
| Node.js App    | CPU / Event Loop | High CPU, slow JS execution             | Cluster mode, offload heavy tasks, async jobs             |
| Node.js App    | Memory           | Memory leaks, crashes                   | Monitor with PM2, optimize objects                        |
| MongoDB        | Query / Index    | Full collection scans, slow queries     | Use indexes (single/compound), explain()                  |
| MongoDB        | Disk I/O         | SSD/HD slow, writes blocked             | Use SSDs, sharding, reduce document size                  |
| MongoDB        | RAM              | Indexes too large for RAM               | Monitor indexSize, add RAM, remove unused indexes         |
| MongoDB        | Sharding         | Uneven shard distribution               | Choose good shard key, hashed shard for even distribution |
