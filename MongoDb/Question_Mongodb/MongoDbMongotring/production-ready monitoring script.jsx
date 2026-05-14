Perfect! Let’s build a full production-ready monitoring script in Node.js that tracks:


MongoDB slow operations (db.currentOp)


Index usage (explain)


Redis cache metrics (hits, misses, memory)


Logs metrics and can be extended for alerting / Grafana / Prometheus



import { MongoClient } from "mongodb";
import Redis from "ioredis";

// ---------------------------
// MongoDB Config
// ---------------------------
const mongoUri = "mongodb://mongo1:27017,mongo2:27017,mongo3:27017/?replicaSet=rs0";
const mongoClient = new MongoClient(mongoUri);

// ---------------------------
// Redis Config
// ---------------------------
const redis = new Redis({
  host: "127.0.0.1",
  port: 6379,
  password: "StrongRedisPassword",
});

// ---------------------------
// Monitoring Function
// ---------------------------
async function monitorSystem() {
  try {
    await mongoClient.connect();
    const adminDb = mongoClient.db("admin");

    console.log("\n=== MongoDB Slow Ops ===");
    const slowOps = await adminDb.command({
      currentOp: true,
      "secs_running": { "$gt": 5 }, // ops running >5s
    });

    if (slowOps.inprog.length === 0) {
      console.log("No slow ops detected.");
    } else {
      for (const op of slowOps.inprog) {
        console.log(`OpID: ${op.opid}, NS: ${op.ns}, Running: ${op.secs_running}s, Op: ${op.op}`);

        // Explain query for index usage
        if (op.op === "query" && op.ns && op.query) {
          const [dbName, collName] = op.ns.split(".");
          const collection = mongoClient.db(dbName).collection(collName);
          const explain = await collection.find(op.query).explain("executionStats");

          console.log("Index Usage:");
          const plan = explain.queryPlanner.winningPlan;
          const indexUsed = plan.inputStage?.indexName || plan.stage || "None";
          console.log({
            indexUsed,
            docsExamined: explain.executionStats.totalDocsExamined,
            executionTimeMs: explain.executionStats.executionTimeMillis,
          });
        }
      }
    }

    // ---------------------------
    // Redis Metrics
    // ---------------------------
    console.log("\n=== Redis Metrics ===");
    const info = await redis.info("stats"); // Redis stats section
    const lines = info.split("\r\n");
    const stats = {};
    lines.forEach(line => {
      if (line.includes(":")) {
        const [key, value] = line.split(":");
        stats[key] = value;
      }
    });

    console.log({
      hits: stats.keyspace_hits,
      misses: stats.keyspace_misses,
      evictedKeys: stats.evicted_keys,
      usedMemoryMB: (parseInt(stats.used_memory, 10) / 1024 / 1024).toFixed(2),
      maxMemoryMB: (parseInt(stats.maxmemory, 10) / 1024 / 1024).toFixed(2),
      keys: stats.total_keys || "N/A",
    });

  } catch (err) {
    console.error("Monitoring error:", err);
  } finally {
    await mongoClient.close();
  }
}

// ---------------------------
// Run periodically
// ---------------------------
setInterval(monitorSystem, 10000); // every 10 seconds


🧠 How It Works


MongoDB Monitoring


Fetch current running ops with currentOp


Filter slow ops >5s


Run explain("executionStats") on query ops → index usage, docs scanned, execution time




Redis Monitoring


Fetch Redis stats via INFO stats


Track cache hits, misses, evictions, memory usage


Helps detect cache inefficiency or memory issues




Interval


Script runs every 10 seconds


Can be hooked to Prometheus / Grafana for dashboards





🔹 Benefits


Real-time detection of slow Mongo queries


Identify missing indexes


Track Redis memory & hit/miss ratio


Can trigger alerts if thresholds exceeded


Lightweight, Node.js + MongoDB + Redis only



🔹 Next Steps (Optional)


Send alerts to Slack, PagerDuty, or email if:


Slow query > 10s


Redis memory > 80%


Cache hit ratio < 80%




Save metrics to Prometheus/Grafana for historical analysis


Extend to clustered MongoDB and Redis


