import redisClient from "../../../config/redis.connect/connect.js";
import User from "../../../models/User.js";


export async function userFirst(req, res) {

  try {

    const { name, email } = req.body;


    // 1. Write to MongoDB
    const user = await User.create({
      name,
      email
    });


    // 2. Write the same data to Redis
    await redisClient.setEx(
      `student:${email}`,
      45,
      JSON.stringify(user)
    );


    // 3. Send response
    return res.status(201).json({

      message: "User created",

      user

    });


  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }

}