import redisClient from "./redis.js";

async function stack() {
  // Push
  await redisClient.lPush("stack", "A");
  await redisClient.lPush("stack", "B");
  await redisClient.lPush("stack", "C");

  // Pop
  console.log(await redisClient.lPop("stack")); // C
  console.log(await redisClient.lPop("stack")); // B
  console.log(await redisClient.lPop("stack")); // A
}

stack();