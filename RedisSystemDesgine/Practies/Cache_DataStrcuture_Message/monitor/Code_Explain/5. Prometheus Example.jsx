5. Prometheus Example

Install:

npm install prom-client

Code:

import client from "prom-client";

const memoryGauge = new client.Gauge({
  name: "redis_memory_bytes",
  help: "Redis memory usage"
});

setInterval(async () => {
  const info = await redis.info("memory");

  const usedMemory = info.match(/used_memory:(\d+)/);

  memoryGauge.set(Number(usedMemory[1]));

}, 5000);

Prometheus collects:

redis_memory_bytes 10485760

Grafana graph:

Memory
 ^
 |
 |      /
 |    /
 |  /
 |/
 +---------------->
          Time