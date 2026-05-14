⏳ 5. Step 3 — TTL System (Expiration Engine)

Redis does NOT scan everything always — we simulate a simple version:

// ttl.js
const { store } = require("./store");

function startTTLWatcher() {
  setInterval(() => {
    const now = Date.now();

    for (const [key, value] of store.entries()) {
      if (value.expiresAt && now > value.expiresAt) {
        store.delete(key);
      }
    }
  }, 1000); // runs every 1 second
}

module.exports = { startTTLWatcher };


👉 This is “active expiration” (simplified Redis behavior)