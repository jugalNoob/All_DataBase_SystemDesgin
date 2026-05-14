import express from 'express';
import rout from './router/routes.js';

// import dbInstance from "./db/connect.js";
import { mongoBreaker } from "./db/Rety_Connect.js";

const app = express();
app.use(express.json());

const PORT = 3000;


app.use(rout)



try {
  await mongoBreaker.fire();   // ✅ start connection
  console.log("🚀 App started");
} catch (err) {
  console.error("💥 App failed:", err.message);
  process.exit(1);
}

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
