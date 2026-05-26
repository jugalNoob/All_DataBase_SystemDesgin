import express from 'express';
import rout from './router/routes.js';
import  { connectMongo  } from './db/conn.js';


const app = express();
app.use(express.json());

const PORT = 3000;



app.use(rout)


try {
  await connectMongo();   // ✅ start connection
  console.log("🚀 App started");
} catch (err) {
  console.error("💥 App failed:", err.message);
  process.exit(1);
}


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
