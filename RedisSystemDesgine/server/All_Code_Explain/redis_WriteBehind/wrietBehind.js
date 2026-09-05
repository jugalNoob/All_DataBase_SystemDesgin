WriteBehined

import Redis from "ioredis";
import Student from "./models/student.js";

const redis = new Redis();

// 1. Receive user data and put it into Redis
export async function userFirst(req, res) {
  try {
    const { name, email } = req.body;

    const user = { name, email };

    // Queue user
    await redis.lpush(
      "redisThrough",
      JSON.stringify(user)
    );

    res.json({
      message: "User added to Redis queue"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}


// 2. Worker reads user from Redis
export async function getAndCreate() {
  while (true) {

    const data = await redis.rpop("redisThrough");

    if (!data) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      continue;
    }

    const user = JSON.parse(data);

    await Student.create({
      name: user.name,
      email: user.email
    });

    console.log("Saved to MongoDB:", user);
  }
}


User
  │
  ▼
POST /user
  │
  ▼
Redis List
redisThrough
  │
  │ RPOP
  ▼
Worker
  │
  ▼
MongoDB

For example, user sends:

{
  name: "Jugal",
  email: "jugal@gmail.com"
}

Redis stores:

redisThrough
┌──────────────────────────────┐
│ {"name":"Jugal","email":...} │
└──────────────────────────────┘

Then the worker does:

const data = await redis.rpop("redisThrough");

and gets:

'{"name":"Jugal","email":"jugal@gmail.com"}'

Then:

const user = JSON.parse(data);

gives:

{
  name: "Jugal",
  email: "jugal@gmail.com"
}

and finally:

await Student.create(user);

saves it to MongoDB.