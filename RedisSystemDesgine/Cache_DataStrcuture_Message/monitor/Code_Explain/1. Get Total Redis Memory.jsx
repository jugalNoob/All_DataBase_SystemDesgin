1. Get Total Redis Memory
import { createClient } from "redis";

const redis = createClient();
await redis.connect();

const info = await redis.info("memory");

console.log(info);

Output:

used_memory:10485760
used_memory_human:10.00M
used_memory_peak_human:15.00M
maxmemory_human:1.00G

Use Case:

Check current memory usage.
Send metrics to Grafana/Prometheus.