import CircuitBreaker from "opossum";
import mongoose from "mongoose";
import {retryConnect} from '../utlis/retry/retryFnDb_Connect.js'

export const connectMongo = async () => {

    const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';


  try {
    await retryConnect(() =>
      mongoose.connect(MONGO_URI, {
           maxPoolSize: 50,
      minPoolSize: 5,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 30000,
      monitorCommands: true,
      })
    )

    console.log("✅ MongoDB Connected");

  } catch (err) {
    console.error("💥 DB connection failed, exiting...");
    process.exit(1); // 🔥 important
  }
};




// export const connectMongo = async () => {


//     const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';


//   try {
//     await retryConnect(() =>
//       mongoose.connect( MONGO_URI, {
//         maxPoolSize: 50,
//         minPoolSize: 5,
//       })
//     )(); // ✅ call it

//     console.log("✅ MongoDB Connected");

//   } catch (err) {
//     console.error("💥 DB connection failed, exiting...");
//     process.exit(1);
//   }
// };




// // 🔥 Circuit Breaker (retry inside)
// export const mongoBreaker = new CircuitBreaker(
//   () => retryConnect(connectMongo),   // ✅ correct usage
//   {
//     timeout: 8000,
//     errorThresholdPercentage: 50,
//     resetTimeout: 10000,
//   }
// );

// // ❗ Fallback (for connection → just log)
// mongoBreaker.fallback(() => {
//   console.error("🚨 DB unavailable - cannot connect");
//   return null;
// });

// // 🔔 Events
// mongoBreaker.on("open", () => {
//   console.warn("🚨 Circuit OPEN - DB down");
// });

// mongoBreaker.on("halfOpen", () => {
//   console.warn("⚠️ Trying DB recovery...");
// });

// mongoBreaker.on("close", () => {
//   console.log("✅ Circuit CLOSED - DB recovered");
// });

// mongoBreaker.on("failure", (err) => {
//   console.error("❌ Mongo connection failed:", err.message);
// });

// mongoBreaker.on("timeout", () => {
//   console.error("⏱️ Mongo connection timeout");
// });




// 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';
// import mongoose from "mongoose";

// import {setupMonitoring, startPoolMonitoring } from "./Pool.Monitoring.js";

// export const connectMongo = async () => {
//   const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';

//   try {
//     console.log("🔌 Connecting to MongoDB...");
//     await mongoose.connect(MONGO_URI, {
//       maxPoolSize: 50,
//       minPoolSize: 5,
//       connectTimeoutMS: 10000,
//       socketTimeoutMS: 30000,
//       monitorCommands: true,
//     });

//     console.log("✅ MongoDB connected successfully");

//     const client = mongoose.connection.getClient();
//     setupMonitoring(client);     // attach event listeners
//     startPoolMonitoring();       // start periodic stats

//   } catch (error) {
//     console.error("❌ MongoDB connection failed:", error.message);
//     process.exit(1);
//   }

//   mongoose.connection.on("disconnected", () => console.warn("⚠️ MongoDB disconnected"));
//   mongoose.connection.on("reconnected", () => console.log("🔁 MongoDB reconnected"));
//   mongoose.connection.on("error", (err) => console.error("❌ MongoDB runtime error:", err.message));
// };
