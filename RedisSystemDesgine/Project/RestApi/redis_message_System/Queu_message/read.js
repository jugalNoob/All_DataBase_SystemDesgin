import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);

async function worker() {

  console.log("Worker started...");

  while (true) {

    try {

      const result = await redis.blpop(
        "queue",
        0
      );

      if (!result) {
        continue;
      }

      const [queueName, value] = result;

      const user = JSON.parse(value);

      console.log("Queue:", queueName);
      console.log("User:", user);

      // Do your work here
      await processUser(user);

    } catch (error) {

      console.error(
        "Worker error:",
        error.message
      );

    }
  }
}

async function processUser(user) {

  console.log(
    "Processing:",
    user.name,
    user.email
  );

  await new Promise(resolve =>
    setTimeout(resolve, 1000)
  );

  console.log("Processing complete");
}

worker();