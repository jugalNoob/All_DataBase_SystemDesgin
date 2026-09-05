6. Node.js monitoring

Since you're using Node.js + Redis/ioredis, you can expose Redis metrics from your backend:

const info = await redis.info("memory");


console.log(info);

Or parse it:

const info = await redis.info("memory");


const memory = {};


for (const line of info.split("\r\n")) {
  if (!line || line.startsWith("#")) continue;


  const [key, value] = line.split(":");
  memory[key] = value;
}


console.log({
  usedMemory: memory.used_memory,
  usedMemoryHuman: memory.used_memory_human,
  rss: memory.used_memory_rss_human,
  fragmentation: memory.mem_fragmentation_ratio,
});

For a real production monitoring system, I'd use:

Redis → Prometheus → Grafana

Then you can make dashboards showing Redis memory over time, eviction rate, hit/miss ratio, clients, and throughput.

