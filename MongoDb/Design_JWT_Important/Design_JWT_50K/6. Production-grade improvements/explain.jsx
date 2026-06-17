🔐 1. Access + Refresh Token strategy
Access token (fast, short-lived)
15 min expiry
Refresh token (stored in Redis or DB)
7–30 days expiry
⚡ 2. Redis for refresh token (very important)
Redis:
userId → refreshToken

✔ fast validation
✔ revoke support
✔ scalable

🧠 3. Caching user (optional optimization)
Redis:
email → user data

👉 reduces MongoDB reads further

🚨 4. Rate limiting (critical at 50k QPS)
100 requests / minute / IP

Prevents:

brute force login
DDOS spikes
⚙️ 7. MongoDB optimization

Only ONE critical index:

userSchema.index({ email: 1 }, { unique: true });

👉 Everything else is unnecessary for auth

🧠 8. Why JWT scales to 50k QPS

| Component  | Load                   |
| ---------- | ---------------------- |
| DB         | only login             |
| API server | stateless              |
| JWT verify | CPU only               |
| Redis      | optional refresh token |


⚡ 9. Bottleneck analysis
❌ Bad design bottlenecks:
DB hit on every request
multiple indexes on auth table
no caching
no rate limit
✅ Good design:
DB only on login
JWT stateless verification
minimal index (email only)
Redis for refresh tokens
🚀 10. Final interview answer

👉 “At 50k QPS, I design JWT auth to be fully stateless. MongoDB is only used for login with a unique email index. After authentication, all requests are validated using JWT verification without DB calls. I use short-lived access tokens and refresh tokens stored in Redis for scalability and revocation. I also add rate limiting and keep indexing minimal to reduce write overhead.”

🧠 ONE-LINE MEMORY

👉 “Login hits DB once, everything after that is JWT CPU verification.”