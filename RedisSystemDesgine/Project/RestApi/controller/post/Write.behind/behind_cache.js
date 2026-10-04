import redisClient from "../../../config/redis.connect/connect.js";

///write Behind Cache System 

// 1. Receive user data and put it into Redis
import redisClient from "../../../config/redis.connect/connect.js";


// Producer
export async function userFirst(req, res) {

  try {

    const { name, email } = req.body;

    const user = {
      name,
      email
    };


    // Put user into Redis queue
    await redisClient.lpush(
      "redisThrough",
      JSON.stringify(user)
    );


    return res.status(202).json({

      message: "User accepted and queued",

    });

  } catch (error) {

    return res.status(500).json({
      error: error.message
    });

  }

}