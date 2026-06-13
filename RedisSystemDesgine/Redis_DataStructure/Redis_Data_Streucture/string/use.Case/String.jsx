🧠 Real-world Use Cases
🔥 1. Cache system
SET user:1 "data"
🔥 2. Session system
SET session:user1 token123 EX 3600
🔥 3. Views counter
INCR post:1:views
🔥 4. Rate limiting
INCR api:user:1