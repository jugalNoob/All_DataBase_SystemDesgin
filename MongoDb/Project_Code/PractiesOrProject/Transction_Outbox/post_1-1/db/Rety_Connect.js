import CircuitBreaker from "opossum";
import mongoose from "mongoose";

// 🔁 Jitter
function jitter(base, attempt, max) {
  const delay = Math.min(base * 2 ** attempt, max);
  return Math.floor(Math.random() * delay);
}

// 🔁 Retry Logic
async function retryConnect(fn, retries = 5, base = 500, max = 5000) {
  for (let i = 0; i < retries; i++) {
    try {
      console.log(`🔁 DB Connect Attempt ${i + 1}`);
      return await fn();
    } catch (err) {
      console.error("❌ Connection failed:", err.message);

      if (i === retries - 1) throw err;

      const delay = jitter(base, i, max);
      console.log(`⏳ Retrying in ${delay}ms...`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
}



// 🔥 Mongo Connect Function
const connectMongo = async () => {
  const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';




  if (!MONGO_URI) throw new Error("DB URL missing");

  await mongoose.connect(MONGO_URI, {
    maxPoolSize: 50,
    minPoolSize: 5,
    connectTimeoutMS: 5000,
    socketTimeoutMS: 20000,
  });

  console.log("✅ MongoDB Connected");
};

// 🔥 Circuit Breaker (retry inside)
export const mongoBreaker = new CircuitBreaker(
  () => retryConnect(connectMongo),   // ✅ correct usage
  {
    timeout: 8000,
    errorThresholdPercentage: 50,
    resetTimeout: 10000,
  }
);

// ❗ Fallback (for connection → just log)
mongoBreaker.fallback(() => {
  console.error("🚨 DB unavailable - cannot connect");
  return null;
});

// 🔔 Events
mongoBreaker.on("open", () => {
  console.warn("🚨 Circuit OPEN - DB down");
});

mongoBreaker.on("halfOpen", () => {
  console.warn("⚠️ Trying DB recovery...");
});

mongoBreaker.on("close", () => {
  console.log("✅ Circuit CLOSED - DB recovered");
});

mongoBreaker.on("failure", (err) => {
  console.error("❌ Mongo connection failed:", err.message);
});

mongoBreaker.on("timeout", () => {
  console.error("⏱️ Mongo connection timeout");
});


// const breaker = new CircuitBreaker(
//   () => retryConnect(connectMongo),  // ✅ retry inside breaker
//   {
//     timeout: 8000,
//     errorThresholdPercentage: 50,
//     resetTimeout: 10000,
//   }
// );

// 🔥 4. Fallback
// breaker.fallback(() => {
//   console.error("🚨 DB unavailable - fallback triggered");
//   return null; // or cached connection / exit
// });

// 🔥 5. Events (VERY IMPORTANT)
// breaker.on("open", () => {
//   console.warn("🚨 Circuit OPEN - DB down");
// });

// breaker.on("halfOpen", () => {
//   console.warn("⚠️ Trying DB recovery...");
// });

// breaker.on("close", () => {
//   console.log("✅ Circuit CLOSED - DB recovered");
// });

// 🔥 6. Start App
// try {
//   await breaker.fire();
//   console.log("🚀 App started successfully");
// } catch (err) {
//   console.error("💥 App failed to start:", err.message);
//   process.exit(1);
// }

// 🧠 HOW IT WORKS (STEP-BY-STEP)
// ✅ Case 1: Normal
// Start → Breaker → Retry → Mongo → Connected ✅

// ⚠️ Case 2: Temporary DB issue
// Start → Retry (1 fail) → Retry (2 fail) → Retry (3 success)

// ❌ Case 3: DB Down
// Retry fails → Breaker OPEN → Fallback → No DB calls

// 🔄 Case 4: Recovery
// 10s later → HALF-OPEN → Test request
//  → Success → CLOSE
//  → Fail → OPEN again

// 🔥 ASCII SYSTEM DESIGN
//               ┌──────────────┐
//               │   App Start  │
//               └──────┬───────┘
//                      ↓
//         ┌──────────────────────────┐
//         │   Circuit Breaker        │
//         │  (Failure Protection)    │
//         └──────┬─────────┬────────┘
//                │         │
//         CLOSED │         │ OPEN
//                ↓         ↓
//      ┌────────────────┐   ┌──────────────┐
//      │ Retry Mechanism│   │   Fallback    │
//      │ (Jitter Backoff)│  │ (Safe Exit)   │
//      └──────┬─────────┘   └──────────────┘
//             ↓
//      ┌──────────────────┐
//      │ MongoDB Connect  │
//      └────────┬─────────┘
//               ↓
//         ┌──────────────┐
//         │   MongoDB    │
//         └──────────────┘

// 🔥 WHY THIS DESIGN IS POWERFUL
// ❌ Without it
// App start → DB down → crash 💥

// ✅ With it
// Temporary failure → retry
// Persistent failure → breaker open
// System stable ✅

// ⚡ REAL-WORLD USAGE

// Used in:

// Payment systems 💳
// Banking apps 🏦
// E-commerce (Amazon-like) 🛒
// High-scale APIs (100k req/sec)
// 🧠 INTERVIEW ANSWER (🔥 PERFECT)

// 👉 Say:

// “I combine retry with exponential backoff and jitter with a circuit breaker to ensure reliable database connectivity while preventing cascading failures during outages.”

// 🚀 NEXT LEVEL (If you want)