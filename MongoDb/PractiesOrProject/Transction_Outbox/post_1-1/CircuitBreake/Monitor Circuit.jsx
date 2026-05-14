mongoBreaker.on("open", () => {
  console.warn("🚨 Circuit OPEN - Mongo is failing");
});

mongoBreaker.on("halfOpen", () => {
  console.warn("⚠️ Circuit HALF-OPEN - Testing Mongo");
});

mongoBreaker.on("close", () => {
  console.log("✅ Circuit CLOSED - Mongo recovered");
});
