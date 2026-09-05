import redis from "../redis.js";

async function addBlockedUser(email) {
  await redis.lPush(
    "blockuser",
    JSON.stringify({
      email,
      message: "User is blocked",
      time: new Date().toISOString(),
    })
  );

  console.log("Added to queue");
}

addBlockedUser("jugal@gmail.com");