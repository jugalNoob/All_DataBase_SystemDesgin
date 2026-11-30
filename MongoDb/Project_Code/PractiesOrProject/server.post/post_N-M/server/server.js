import mongoose from "mongoose";

import { app } from "./app.js";
import { connectMongo  } from "./db/conn.js";

try {
  await connectMongo();

  console.log("Database setup completed");

  const port = 9000;

  const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });

  process.on("SIGINT", async () => {
    server.close(async () => {
      try {
        await mongoose.disconnect();

        console.log("Databases disconnected");

        process.exit(0);
      } catch (error) {
        console.error(error);
        process.exit(1);
      }
    });
  });
} catch (error) {
  console.error(error);
}