import mongoose from "mongoose";

console.log('jugal')

export function startPoolMonitoring() {
  const client = mongoose.connection.getClient();

  if (!client) {
    console.warn("⚠️ MongoDB client not ready yet. Monitoring will start after connection.");
    mongoose.connection.once("open", () => {
      console.log("✅ MongoDB connection ready, starting pool monitoring...");
      startPoolMonitoring(); // retry now that connection is ready
    });
    return;
  }

  console.log("📊 Starting MongoDB pool monitoring...");

  // 1️⃣ Monitor basic pool stats
  setInterval(() => {
    try {
      const pool = client.topology.s.pool;

      if (pool) {
        console.log("📊 Pool Stats:");
        console.log("Total:", pool.totalConnectionCount);
        console.log("Available:", pool.availableConnectionCount);
        console.log("In Use:", pool.checkedOutConnectionCount);
      }
    } catch (err) {
      console.warn("⚠️ Pool stats unavailable yet:", err.message);
    }
  }, 10000);

  // 2️⃣ Monitor session pool
  setInterval(() => {
    try {
      const sessionPool = client.topology.s.sessionPool;
      if (sessionPool) {
        console.log("Current session pool size:", sessionPool.sessions.size);
      }
    } catch (err) {
      console.warn("⚠️ Session pool unavailable yet:", err.message);
    }
  }, 5000);
}
