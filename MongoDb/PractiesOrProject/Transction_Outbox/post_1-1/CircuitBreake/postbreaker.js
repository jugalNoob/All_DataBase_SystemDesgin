

//Post Mongodb  Important 


import CircuitBreaker from "opossum";
import { RegisterGet } from "../model/student.js";

function jitter(base, attempt, max) {
  const jit = Math.min(base + Math.pow(2, attempt), max);
  return Math.floor(Math.random() * jit);
}

// ----------------- 2️⃣ Retry Wrapper -----------------
function wrap(fn, base = 1000, retries = 5, maxDelay = 10000) {
  return async function (...args) {
    for (let i = 0; i < retries; i++) {
      try {
        console.log(`Attempt ${i + 1}`);
        const result = await fn(...args); // await in case fn is async
        return result;
      } catch (err) {
        console.error(`Error: ${err.message || err}`);

        if (i === retries - 1) {
          throw err; // rethrow after max retries
        }

        const delay = jitter(base, i, maxDelay);
        console.log(`Retrying after ${delay}ms...`);
        await new Promise(res => setTimeout(res, delay));
      }
    }
  };
}




// Mongo query wrapper
const mongoQuery = async () => {
  // optional: fail fast if query is empty
  if (!query) throw new Error("Invalid query");

  return await RegisterGet.find(query).skip(skip).limit(limit).lean();
};


const retryMongoQuery = wrap(mongoQuery, 500, 3, 5000);

// const retryMongoQuery = wrap(mongoQuery, 500, 3, 5000);


const options = {
  timeout: 3000,                // fail if query >3s
  errorThresholdPercentage: 50, // open circuit if 50% failures
  resetTimeout: 10000,           // try again after 10s
  rollingCountBuckets: 10,       // internal failure tracking
  rollingCountTimeout: 10000     // 10s window
};

export const mongoBreaker = new CircuitBreaker(
  retryMongoQuery,   // ✅ MUST pass retry function
  options
);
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

