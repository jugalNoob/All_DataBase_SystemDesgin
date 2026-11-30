
// import { Login } from "../../model/mongodb/Login/login.js";
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

export const streamredis = async (req, res) => {
  try {
    const { name, email } = req.body;

    // // 1. Save user in MongoDB
    // const userpost = await Login.create({
    //   name,
    //   email
    // });

    // 2. Add event to Redis Stream
    const streamId = await redis.xadd(
      "user-stream",
      "*",
      "name",
      name,
      "email",
      email
    );

    // 3. Get stream length
    const streamLength = await redis.xlen("user-stream");

    console.log("Stream ID:", streamId);
    console.log("Stream Length:", streamLength);


    res.status(201).json({
      message: "User created",
      // user: userpost,
      streamId,
      streamLength
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};