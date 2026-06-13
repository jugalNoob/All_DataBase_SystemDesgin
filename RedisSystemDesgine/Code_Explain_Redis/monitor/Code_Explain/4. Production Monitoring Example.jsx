4. Production Monitoring Example

Create a monitoring job:

setInterval(async () => {
  const memoryInfo = await redis.info("memory");

  console.log(memoryInfo);

}, 10000);

Flow:

Node.js
   ↓
Redis INFO memory
   ↓
used_memory = 500MB
   ↓
Log / Prometheus
   ↓
Grafana Dashboard