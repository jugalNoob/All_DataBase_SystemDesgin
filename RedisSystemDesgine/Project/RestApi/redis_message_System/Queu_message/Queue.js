import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

export const streamredis = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = {
      name,
      email
    };

    const queueLength = await redis.rpush(
      "queue",
      JSON.stringify(user)
    );

    res.status(201).json({
      message: "User added to queue",
      queueLength
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Something went wrong"
    });
  }
};