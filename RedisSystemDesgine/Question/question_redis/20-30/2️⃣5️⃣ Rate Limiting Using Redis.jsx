2️⃣5️⃣ Rate Limiting Using Redis

Used in APIs.

User → Request Counter → Limit Check

Example:

INCR user:101
EXPIRE user:101 60