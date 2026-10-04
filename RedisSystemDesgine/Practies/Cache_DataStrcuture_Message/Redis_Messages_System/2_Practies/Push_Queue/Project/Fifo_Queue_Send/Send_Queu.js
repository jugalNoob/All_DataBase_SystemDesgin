import redisClient from "../../config/redis.js";

export const redisqueue = async (req, res) => {
  try {
    const { name, email } = req.body;

    const payload = {
      name,
      email,
    };

    const queueLength = await redisClient.lPush(
      "blockuser",
      JSON.stringify({
        email,
        type: "BLOCKED",
        message: "User is blocked. Try again later.",
        time: new Date().toISOString(),
      })
    );

    console.log("Payload:", payload);
    console.log("Queue Length:", queueLength);

    res.status(200).json({
      success: true,
      message: "User added to Redis queue",
      queueLength,
      payload,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};