import "dotenv/config";
import redisClient from "./config/redis.js";
import { connectMongo } from "./db/conn.js";
import session from "express-session";
import { student } from "./model/student.js";
import express from "express";
import jwt from "jsonwebtoken";
import cookies from "cookie-parser";
import { RedisStore } from "connect-redis";
import { createClient } from "redis";
import {Rout} from './router/routes.js'

const app=express()

const sessionRedis = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

sessionRedis.on("error", (err) => {
  console.error("Session Redis error:", err);
});

await sessionRedis.connect();

app.use(
  session({
    store: new RedisStore({
      client: sessionRedis,
      prefix: "myapp:sess:",
    }),
    secret: process.env.SESSION_SECRET || "change-this-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // Local HTTP development only
      maxAge: 60 * 60 * 1000,
    },
  })
);


app.use(express.json())
app.use(Rout)
try {
  await connectMongo()
} catch (error) {
  console.log(error)
}


// 1 SingUp ::::::::::::::::::::::::::::

// 2 Login :::::::::::::::::::






const port=9000

app.listen(port , ()=>{
  console.log(port)
})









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