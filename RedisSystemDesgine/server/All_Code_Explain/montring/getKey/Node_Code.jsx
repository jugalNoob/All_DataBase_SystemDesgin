Yes. Since you're using Node.js + ioredis, you can make a small Redis monitoring function to get the number of keys + memory usage.

import Redis from "ioredis";


const redis = new Redis({
  host: "localhost",
  port: 6379,
});


async function redisMonitor() {
  try {
    // Total number of keys
    const totalKeys = await redis.dbsize();


    // Redis memory information
    const memoryInfo = await redis.info("memory");


    const memory = {};


    for (const line of memoryInfo.split("\r\n")) {
      if (!line || line.startsWith("#")) continue;


      const [key, value] = line.split(":");


      if (key && value !== undefined) {
        memory[key] = value;
      }
    }


    console.log("Redis Monitor");
    console.log("-------------------------");
    console.log("Total Keys:", totalKeys);
    console.log("Used Memory:", memory.used_memory_human);
    console.log("RSS Memory:", memory.used_memory_rss_human);
    console.log("Max Memory:", memory.maxmemory_human);
    console.log(
      "Fragmentation:",
      memory.mem_fragmentation_ratio
    );
  } catch (error) {
    console.error("Redis monitoring error:", error);
  }
}


redisMonitor();

Output could look like:

Redis Monitor
-------------------------
Total Keys: 15243
Used Memory: 18.42M
RSS Memory: 25.71M
Max Memory: 1G
Fragmentation: 1.39
If you only want the number of keys

Much simpler:

const totalKeys = await redis.dbsize();


console.log("Total Redis Keys:", totalKeys);
For your backend monitoring API

You could expose it as:

app.get("/monitor/redis", async (req, res) => {
  const totalKeys = await redis.dbsize();


  const info = await redis.info("memory");


  const memory = {};


  for (const line of info.split("\r\n")) {
    if (!line || line.startsWith("#")) continue;


    const [key, value] = line.split(":");


    if (key && value !== undefined) {
      memory[key] = value;
    }
  }


  res.json({
    keys: totalKeys,
    memory: {
      used: memory.used_memory_human,
      rss: memory.used_memory_rss_human,
      max: memory.maxmemory_human,
      fragmentation: memory.mem_fragmentation_ratio,
    },
  });
});

Then:

GET /monitor/redis

returns:

{
  "keys": 15243,
  "memory": {
    "used": "18.42M",
    "rss": "25.71M",
    "max": "1G",
    "fragmentation": "1.39"
  }
}

This is a good starting point for a Redis + Prometheus/Grafana monitoring dashboard.