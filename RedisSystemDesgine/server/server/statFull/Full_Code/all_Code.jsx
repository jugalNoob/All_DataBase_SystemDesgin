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

try {
  await connectMongo()
} catch (error) {
  console.log(error)
}


// 1 SingUp ::::::::::::::::::::::::::::

app.post('/sign',async(req,res)=>{
  try {
  let {name , email ,password}=req.body

  const crea=await student.create({name , email ,password})
  console.log(crea)
  res.send(crea)
  } catch (error) {
    console.log(error)
  }
})

// 2 Login :::::::::::::::::::



app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await student.findOne({ email });

    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    // Example only: assumes plain-text passwords
    if (password !== user.password) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    // Save login information in the session
    req.session.userId = user._id.toString();

    req.session.save((err) => {
      if (err) {
        return res.status(500).json({
          error: 'Could not save session'
        });
      }

      return res.status(200).json({
        message: 'Login successful',
        user: {
          id: user._id,
          email: user.email
        }
      });
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error'
    });
  }
});





app.get('/profile', async (req, res) => {
  try {
    // Check session
    if (!req.session.userId) {
      return res.status(401).json({
        error: 'Please login first'
      });
    }

    // Get user ID from session and find user
    const user = await student.findById(req.session.userId)
      .select('-password');

      console.log(user)
    if (!user) {
      return res.status(401).json({
        error: 'User not found'
      });
    }

    return res.json({
      message: 'Authenticated successfully',
      user
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Internal server error'
    });
  }
});






app.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        error: 'Logout failed'
      });
    }

    res.clearCookie('connect.sid', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/'
    });

    return res.json({
      message: 'Logout successful'
    });
  });
});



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