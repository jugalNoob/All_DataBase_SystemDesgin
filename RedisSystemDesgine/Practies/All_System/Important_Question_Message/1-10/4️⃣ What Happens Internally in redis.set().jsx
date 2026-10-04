4️⃣ What Happens Internally in redis.set()?
await redis.set("user:1", JSON.stringify(data))

Internal flow:

Node.js Client
   ↓
TCP Packet
   ↓
RESP Command
   ↓
Redis Event Loop
   ↓
Create Redis Object
   ↓
Store in Hash Table
   ↓
Return OK