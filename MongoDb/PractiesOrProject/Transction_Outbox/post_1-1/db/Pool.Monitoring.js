import mongoose from "mongoose";

// Event listeners
export function setupMonitoring(client) {
  if (!client) return;

  client.on("connectionPoolCreated", (event) => console.log("🟢 Pool created:", event.address));
  client.on("connectionCreated", () => console.log("➕ New DB connection created"));
  client.on("connectionReady", () => console.log("✅ DB connection ready"));
  client.on("connectionClosed", () => console.log("❌ DB connection closed"));
  client.on("connectionCheckOutStarted", () => console.log("📥 Checking out connection from pool"));
  client.on("connectionCheckOutFailed", (event) => console.error("🚨 Checkout failed:", event.reason));
}

// Periodic pool stats
export function startPoolMonitoring() {
  const client = mongoose.connection.getClient();

  if (!client) {
    console.warn("⚠️ MongoDB client not ready. Will retry after connection.");
    mongoose.connection.once("open", startPoolMonitoring); // retry
    return;
  }

  console.log("📊 Starting MongoDB pool monitoring...");

  setInterval(() => {
    const pool = client.topology?.s?.pool;
    if (!pool) return;
    const usage = (pool.checkedOutConnectionCount / pool.maxPoolSize) * 100;
    console.log(`📊 Pool usage: Total=${pool.totalConnectionCount}, InUse=${pool.checkedOutConnectionCount}, Available=${pool.availableConnectionCount} (${usage.toFixed(1)}%)`);
    if (usage > 80) console.warn("⚠️ High pool usage!");
  }, 10000);

  setInterval(() => {
    const sessionPool = client.topology?.s?.sessionPool;
    if (!sessionPool) return;
    console.log("📊 Session pool size:", sessionPool.sessions.size);
  }, 5000);
}
