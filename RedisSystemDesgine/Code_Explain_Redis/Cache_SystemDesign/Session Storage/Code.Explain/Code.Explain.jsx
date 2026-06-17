Here’s a simple and clean way to understand Session Storage using Redis in Node.js.

We’ll build it like a real interview example:
👉 login → create session → store in Redis → fetch session → logout

🧠 Concept first (very important)

When user logs in:

Server creates a sessionId
Stores session data in Redis
Sends sessionId to browser (cookie)
On every request → server checks Redis
⚙️ Install Redis client
npm install redis express express-session connect-redis
🚀 Simple Session Storage with Redis (Node.js)
1. Create Redis Client
const redis = require("redis");

const client = redis.createClient({
  url: "redis://localhost:6379",
});

client.connect();

client.on("connect", () => {
  console.log("Redis connected");
});
2. Express + Session setup
const express = require("express");
const session = require("express-session");
const RedisStore = require("connect-redis").default;

const app = express();

app.use(express.json());


3. Attach Redis to session store

app.use(
  session({
    store: new RedisStore({ client }),
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 10, // 10 minutes
    },
  })
);


🔐 4. Login API (Create Session)


app.post("/login", (req, res) => {


  const { username } = req.body;

  // fake login check
  if (!username) return res.status(400).send("Username required");

  // create session
  req.session.user = {
    username,
    role: "user",
  };

  res.send("Logged in successfully");
});
📦 5. Protected Route (Read Session)


app.get("/dashboard", (req, res) => {
  if (!req.session.user) {
    return res.status(401).send("Not logged in");
  }

  res.send(`Welcome ${req.session.user.username}`);
});


🚪 6. Logout (Destroy Session)
app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.send("Logged out");
  });
});
🧠 What Redis is doing here

Inside Redis, session looks like:

session:id12345 → {
  user: {
    username: "jugal",
    role: "user"
  }
}
⚡ Flow Diagram
Client → Login API → Session created
        ↓
     Redis stores session
        ↓
Client sends cookie (sessionId)
        ↓
Every request → Redis lookup → allow/deny
🔥 Why Redis for session storage?

✔ Fast (RAM-based)
✔ Shared across multiple servers
✔ Auto-expiry (TTL support)
✔ Scales for load-balanced systems

🧩 Interview One-liner

Session storage in Redis means storing user login state in memory so multiple Node.js servers can access it using a shared session ID.