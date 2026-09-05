import redisClient from "../../config/redis.js";



/// Read Data  Queue Important ------------------------------------<>>>>


async function addBlockedUser(email) {

  //This Redis the message  ------------------>>

  const jobs = await redisClient.lRange("blockuser", 0, -1);
console.log(jobs);


while(jobs){
  console.log(jobs)
}

/// this pop this dlete then message
const job = await redisClient.rPop("blockuser");
console.log(JSON.parse(job));
}

addBlockedUser("jugal@gmail.com");


// ------------------->>Pop  Delete Data Fifo 

import redisClient from "../../config/redis.js";

async function processQueue() {
  while (true) {
    const job = await redisClient.rPop("blockuser");

    if (!job) {
      console.log("Queue is empty");
      break;
    }

    const data = JSON.parse(job);

    console.log("Processing:", data);
  }
}

processQueue();


// API server → only uses lPush().
// Worker/SSE service → uses rPop() (or preferably BRPOP, which waits until a new job arrives).
// lRange() is optional and mainly useful for debugging or inspecting the queue.