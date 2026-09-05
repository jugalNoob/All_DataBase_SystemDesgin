writeThroughBut this specific code has a mistake:

res.setEx(45, 'kio', main)

res is the Express response object, not Redis. You need:

await redis.setEx(...)
Correct write-through example
import Redis from "ioredis";
import Student from "./models/student.js";

const redis = new Redis();

export async function userFirst(req, res) {
  try {
    const { name, email } = req.body;

    // 1. Write to MongoDB
    const main = await Student.create({
      name,
      email
    });

    // 2. Write the same data to Redis
    await redis.setEx(
      `student:${main._id}`,
      45,
      JSON.stringify(main)
    );

    res.json({
      message: "User created",
      user: main
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}
Flow
             User
              ↓
             API
          ↙       ↘
     MongoDB       Redis
       ↓             ↓
    create()      setEx()
          ↘       ↙
           Response

Both are updated during the same request.

So conceptually:

Write-through = write to DB + update cache as part of the same write operation.