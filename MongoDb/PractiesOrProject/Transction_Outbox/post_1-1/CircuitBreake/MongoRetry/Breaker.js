


import CircuitBreaker from "opossum";
import { RegisterGet } from "../../model/student.js";

// Mongo query wrapper
const mongoQuery = async ({ query, skip = 0, limit = 10 }) => {
  // optional: fail fast if query is empty
  if (!query) throw new Error("Invalid query");

  return await RegisterGet.find(query).skip(skip).limit(limit).lean();
};



// const mongoQuery = async ({ query, skip = 0, limit = 10 }) => {
//   if (!query) throw new Error("Invalid query");

//   return await RegisterGet
//     .find(query)
//     .skip(skip)
//     .limit(limit)
//     .lean();
// };




const options = {
  timeout: 3000,                // fail if query >3s
  errorThresholdPercentage: 50, // open circuit if 50% failures
  resetTimeout: 10000,           // try again after 10s
  rollingCountBuckets: 10,       // internal failure tracking
  rollingCountTimeout: 10000     // 10s window
};

export const mongoBreaker = new CircuitBreaker(mongoQuery, options);

// ✅ Fallback when MongoDB is unavailable
mongoBreaker.fallback(() => ({
  message: "DB temporarily unavailable",
  data: [],
  fallback: true
}));

// -------------------------
// Event listeners for failure-awareness
// -------------------------

// Fires on every failure
mongoBreaker.on("failure", (err) => {
  console.error("❌ Mongo query failed:", err.message);
  // Optional: send metrics to monitoring service like Prometheus, Datadog
});

// Fires when circuit opens (too many failures)
mongoBreaker.on("open", () => {
  console.warn("🚨 Circuit OPEN - MongoDB is failing, fallback activated");
});

// Fires when circuit goes half-open (testing recovery)
mongoBreaker.on("halfOpen", () => {
  console.warn("⚠️ Circuit HALF-OPEN - Testing MongoDB recovery");
});

// Fires when circuit closes (MongoDB healthy)
mongoBreaker.on("close", () => {
  console.log("✅ Circuit CLOSED - MongoDB recovered");
});

// Fires on timeout
mongoBreaker.on("timeout", () => {
  console.error("⏱️ Mongo query timed out");
});

// // Fallback when Mongo is unavailable
// mongoBreaker.fallback(({ query, skip, limit }) => {
//   console.warn("⚠️ MongoDB unavailable, using fallback");
//   return []; // empty array as fallback
// });

