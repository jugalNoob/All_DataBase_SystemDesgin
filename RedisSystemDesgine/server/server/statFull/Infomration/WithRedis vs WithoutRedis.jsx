1. Where is session data stored?


There are two common options.

1. :::::::::: 


Option A: Session stored in server memory

Browser

Session ID cookie


Node.js server RAM

Session data stored in memory

Simple for learning, but the default Express session MemoryStore is not suitable for production. Sessions are lost when the process restarts, and separate server instances do not share the same memory.

2 . :::::::::::::: 



Option B: Session stored in Redis
Browser

Session ID cookie


Node.js server

Reads and updates the session


Redis

Stores session data centrally

Useful for production because multiple Node.js instances can share sessions, and sessions can survive a Node.js restart if Redis retains the data.

2. Why use Redis?


2. Why use Redis?
Situation	Server memory	Redis
Learning a basic login system	Good	Optional
Restart Node.js	Sessions are lost	Sessions can remain
Run 3 Node.js servers	Each has separate sessions	All can share sessions
Session expiration	Supported, but MemoryStore is unsuitable for production	TTL and expiration supported
Extra infrastructure	No separate store	Redis must be running


3. Example: without Redis
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
  })
);


This uses Express Session's default in-memory store. You do not need Redis for this basic example, but do not use the default MemoryStore in production.
4. Example: with Redis
app.use(
  session({
    store: new RedisStore({
      client: sessionRedis
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
  })
);


Here, RedisStore tells Express Session to store session data in Redis rather than the default memory store.

Important: Redis is not a permanent database by default. Session persistence across restarts depends on Redis configuration, expiration, and whether the data is retained.
My recommendation
Since you are learning Redis and backend architecture, practice both:
1. Session without Redis to understand how sessions work.
2. Session with Redis to understand external session storage and scaling.