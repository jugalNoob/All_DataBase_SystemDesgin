🔐 JWT vs Redis Session (Core Idea)
🟢 1. JSON Web Token (JWT)
👉 What it is:

A self-contained token that stores user data inside it (encoded + signed).

Flow:
Login → Server creates JWT → Sends to client → Client stores it → Sends with every request
Example JWT contains:
{
  "userId": 101,
  "role": "admin",
  "exp": 1710000000
}


🧠 Deep Understanding (Important)
🟢 JWT = “No server memory”
Server does NOT remember user
Token itself carries identity
Like a passport

👉 Problem:

You cannot easily invalidate token
If stolen → attacker can use it until expiry


🚀 Real-world usage
🟢 JWT is used in:
APIs
Microservices
Mobile apps
Stateless systems

Example:

Node.js REST APIs

