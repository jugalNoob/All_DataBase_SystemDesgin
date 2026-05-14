Perfect! Let’s build a simple Node.js script that:

Detects slow operations in MongoDB (db.currentOp)

Checks index usage (explain)

Tracks metrics like execution time and collection scanned

Logs info for monitoring

This is production-ready but simple.

import { MongoClient } from "mongodb";

// MongoDB connection URI
const uri = "mongodb://mongo1:27017,mongo2:27017,mongo3:27017/?replicaSet=rs0";
const client = new MongoClient(uri);

async function monitorSlowOps() {
  try {
    await client.connect();
    const adminDb = client.db("admin");

    // 1️⃣ Detect slow ops (>5s)
    const slowOps = await adminDb.command({
      currentOp: true,
      "secs_running": { "$gt": 5 }
    });

    if (slowOps.inprog.length === 0) {
      console.log("No slow ops currently");
      return;
    }

    console.log(`Detected ${slowOps.inprog.length} slow ops:`);
    for (const op of slowOps.inprog) {
      console.log(`OpID: ${op.opid}, Namespace: ${op.ns}, Running: ${op.secs_running}s`);

      // 2️⃣ Check index usage if it's a query
      if (op.op === "query" && op.ns) {
        const [dbName, collName] = op.ns.split(".");
        const db = client.db(dbName);
        const collection = db.collection(collName);

        // Run explain on the same query
        const explain = await collection.find(op.query || {}).explain("executionStats");
        console.log("Query stats:");
        console.log({
          indexUsed: explain.queryPlanner.winningPlan.inputStage?.indexName || "None",
          totalDocsExamined: explain.executionStats.totalDocsExamined,
          executionTimeMs: explain.executionStats.executionTimeMillis
        });
      }
    }
  } catch (err) {
    console.error("Error monitoring MongoDB:", err);
  } finally {
    await client.close();
  }
}

// Run every 10 seconds
setInterval(monitorSlowOps, 10000);

🧠 How It Works

currentOp → fetch all running operations

Filter secs_running > 5 → detect slow ops

For queries, use explain("executionStats")

Log index used, docs scanned, execution time

Repeat every 10 seconds → keeps track of metrics

🔹 Benefits

Detects slow queries in real time

Shows index usage → helps optimize missing indexes

Can be connected to Prometheus / Grafana for alerting

Lightweight, no extra dependencies beyond mongodb driver