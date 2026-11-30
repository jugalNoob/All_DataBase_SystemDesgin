import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

async function readStream() {
  let lastId = "0-0";

  while (true) {
    try {
      const result = await redis.xread(
        "BLOCK",
        0,
        "STREAMS",
        "user-stream",
        lastId
      );

      console.log(result)

      if (!result) {
        continue;
      }

      for (const [streamName, messages] of result) {
        for (const [id, fields] of messages) {
          console.log("Stream:", streamName);
          console.log("Message ID:", id);
          console.log("Fields:", fields);

          // IMPORTANT
          lastId = id;
        }
      }

    const streamLength = await redis.xlen("user-stream");
    console.log(streamLength)
    } catch (error) {
      console.error("Redis Stream Error:", error);

      await new Promise(resolve =>
        setTimeout(resolve, 1000)
      );
    }
  }
}

readStream();