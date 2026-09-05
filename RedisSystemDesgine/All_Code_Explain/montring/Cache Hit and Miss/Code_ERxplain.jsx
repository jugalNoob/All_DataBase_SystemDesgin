Cache hit rate

You can calculate:

const hits = Number(stats.keyspace_hits);
const misses = Number(stats.keyspace_misses);


const total = hits + misses;


const hitRate = total === 0
  ? 0
  : (hits / total) * 100;


console.log(`Cache Hit Rate: ${hitRate.toFixed(2)}%`);

For example:

Cache Hit Rate: 94.72%

That's much more useful than looking at keyspace_hits alone.

One important metric: evictions
const evictedKeys = Number(stats.evicted_keys);


console.log("Evicted Keys:", evictedKeys);

If this starts increasing rapidly, Redis is running into its memory limit and removing keys according to your eviction policy.

So keys + memory is enough for learning/basic monitoring, but for the production system you're building, I'd use the 9 metrics above.