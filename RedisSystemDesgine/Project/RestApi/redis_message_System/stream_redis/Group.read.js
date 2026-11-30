import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

const STREAM = "user-stream";
const GROUP = "signup-group";
const CONSUMER = "worker-1";

async function consume() {

  while (true) {

    try {

      const result = await redis.xreadgroup(
        "GROUP",
        GROUP,
        CONSUMER,
        "COUNT",
        10,
        "BLOCK",
        5000,
        "STREAMS",
        STREAM,
        ">"
      );

      if (!result) {
        continue;
      }

      for (const [streamName, messages] of result) {

        for (const [id, fields] of messages) {

          console.log("\n----------------------");

          console.log("Stream:", streamName);
          console.log("Message ID:", id);
          console.log("Fields:", fields);

          try {

            await processMessage(fields);

            // SUCCESS
            await redis.xack(
              STREAM,
              GROUP,
              id
            );

            console.log("ACK:", id);

          } catch (error) {

            console.error(
              "Processing failed:",
              id,
              error.message
            );

            // DON'T XACK
            // Therefore message stays PENDING
          }
        }
      }

    } catch (error) {

      console.error(
        "Consumer error:",
        error.message
      );

      await new Promise(resolve =>
        setTimeout(resolve, 1000)
      );
    }
  }
}

consume()