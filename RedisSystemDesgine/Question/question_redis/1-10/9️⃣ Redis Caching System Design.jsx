9️⃣ Redis Caching System Design
Client
   ↓
API Server
   ↓
Check Redis Cache
   ↓
Found? → Return
Miss?
   ↓
Database Query
   ↓
Store in Redis
   ↓
Return Response