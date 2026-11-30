Good choice — this is exactly the kind of project that makes Redis feel “obvious” instead of mysterious.

We’ll build a Mini Redis Clone in Node.js with 4 core parts:

🧠 What we are building

A lightweight in-memory database with:

✔ Key-value storage (HashMap)
✔ TTL expiration system
✔ Simple TCP protocol (RESP-like)
✔ Event loop behavior (Node.js handles it naturally)

🏗️ 1. Project Architecture
mini-redis/
│
├── server.js          → TCP server (event loop)
├── store.js           → in-memory database (HashMap)
├── ttl.js             → expiration manager
├── protocol.js        → RESP parser
└── commands.js        → SET/GET logic
