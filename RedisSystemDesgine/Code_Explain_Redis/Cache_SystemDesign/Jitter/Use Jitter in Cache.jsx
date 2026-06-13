✅ Correct Way to Use Jitter in Cache

Instead of fixed TTL:

60 seconds


Use:

random between 50–70 seconds

🔥 Simple Cache Jitter Example
function getTTLWithJitter(baseTTL, jitterRange) {
  return baseTTL + Math.floor(Math.random() * jitterRange);
}


Usage:

const ttl = getTTLWithJitter(60, 20); 
// 60 → 80 seconds random

redis.set("user:1", data, "EX", ttl);


Now expiration is spread out.