import express from "express";
import cors from "cors";

import { router } from "./routes/router.js";

import mongoose from "mongoose";
import {connectMongo} from './db/conne.js'

export const app = express();

// Create HTTP server



app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST"],
  })
);

app.use(express.json());

app.use(router);


try {
  await connectMongo()

    console.log("Database setup completed");
} catch (error) {
console.log(error)  
}



const port = 9000;

let server=app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

console.log('jugal')


process.on("SIGINT", async () => {
  server.close(async () => {
    try {
      await Promise.all([
        mongoose.disconnect(),
      
      ]);

      console.log("Databases disconnected");
      process.exit(0);

    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  });
});


