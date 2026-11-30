import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

async function createGroup() {
  try {
    await redis.xgroup(
      "CREATE",
      "user-stream",
      "signup-group",
      "0-0",
      "MKSTREAM"
    );

    console.log("Consumer group created");

  } catch (error) {

    if (error.message.includes("BUSYGROUP")) {
      console.log("Group already exists");
    } else {
      console.error(error);
    }
  }
}

createGroup();