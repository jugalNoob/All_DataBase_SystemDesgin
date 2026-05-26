
import mongoose from "mongoose";

// import {setupMonitoring, startPoolMonitoring } from "./Pool.Monitoring.js";



  const MONGO_URI = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';


class Database {
  static instance = null;

  constructor() {
    if (Database.instance) return Database.instance;
    Database.instance = this;
  }

  async connect() {
    const uri = 'mongodb+srv://jugal786:jugal786@cluster0.sgg8t.mongodb.net/ones?retryWrites=true&w=majority';

    if (!uri) {
      throw new Error("Database URL not provided");
    }

    console.log("Connecting to MongoDB...");

    await mongoose.connect(MONGO_URI, {
      maxPoolSize: 50,
      minPoolSize: 5,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 30000,
    });

    console.log("✅ MongoDB connected successfully");
  }
}

// ✅ Export single instance
const dbInstance = new Database();
export default dbInstance;
