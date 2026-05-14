
'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';
import mongoose from "mongoose";

import {setupMonitoring, startPoolMonitoring } from "./Pool.Monitoring.js";











export const connectMongo = async () => {
  const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';




  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI, {
      maxPoolSize: 50,
      minPoolSize: 5,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 30000,
      monitorCommands: true,
    });

    console.log("✅ MongoDB connected successfully");

    const client = mongoose.connection.getClient();
    setupMonitoring(client);     // attach event listeners
    startPoolMonitoring();       // start periodic stats

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }

  mongoose.connection.on("disconnected", () => console.warn("⚠️ MongoDB disconnected"));
  mongoose.connection.on("reconnected", () => console.log("🔁 MongoDB reconnected"));
  mongoose.connection.on("error", (err) => console.error("❌ MongoDB runtime error:", err.message));
};
