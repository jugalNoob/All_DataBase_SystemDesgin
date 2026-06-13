3. Check Evicted Keys
const stats = await redis.info("stats");

console.log(stats);

Output:

evicted_keys:25

Meaning:

Redis memory full
↓
Old keys removed
↓
evicted_keys increases

If this number keeps increasing, memory pressure exists.