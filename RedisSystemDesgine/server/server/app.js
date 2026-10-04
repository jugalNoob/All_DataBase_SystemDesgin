import {
  redisPub,
  connectRedis,
  redisSub,
  redisClient
} from "./config/redis.js";


await connectRedis()







// LQuee :::::System  ::::::::::::::::::::

// async function test() {
//   const obj = {
//     name: "jugal",
//     age: 45
//   };

//   const result = await redisClient.lPush(
//     "q",
//     JSON.stringify(obj)
//   );

//   console.log("queue", result);
// }

// async function sub() {

//   let queu=  await redisClient.lRange('q' , 0 , -1)
// console.log(queu)
// //   let pop=  await redisClient.lPop('q')
// //   console.log("Subscribed to channel p",pop);

// //   let lp= await redisClient.lLen('q')
// //   console.log(lp)
// }

// async function start() {
//   await connectRedis();

//   // First subscribe
//   await sub();

//   // Then publish
// //   await test();
// }

// start();


// Pub chnagfle :::::::::::::::::::::::::::::
// /