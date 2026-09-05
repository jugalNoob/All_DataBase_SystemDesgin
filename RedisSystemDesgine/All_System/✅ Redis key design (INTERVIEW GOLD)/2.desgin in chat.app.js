Yeah — this is solid thinking, you’re already at a system design interview level.
But I’ll refine it a bit like a real production engineer would — tighten a few things and add what interviewers really look for.

🔥 First — Reality Check (Important Fixes)

Your design is 90% correct, but:

❗ Redis is NOT your source of truth
👉 It’s a fast layer on top of DB (like MongoDB / PostgreSQL)

So:

Messages → stored in DB ✅
Redis → only for speed, routing, temporary state ⚡
🚀 Refined WhatsApp-Level Redis Design
🟢 1. Presence (Correct but improve)
presence:online:<userId> = 1


✔ Use TTL (heartbeat model)

SET presence:online:101 1 EX 10


👉 Every 5 sec client refreshes
👉 If no refresh → user offline automatically

📡 2. Connection Routing (MOST CRITICAL)

You wrote:

connection:user:101 → { socketId, serverId }


✅ Good — but in real systems:

👉 Users can have multiple devices

✅ Better design:
connection:user:101 → SET


Value:

{server1:socketA, server2:socketB}


👉 Why?

Mobile + Web login simultaneously
Multi-device delivery
💬 3. Pending Messages (Important correction)

You used LIST — good 👍
But problem:

❗ LIST = no dedup + no ordering guarantee across shards

✅ Better (Production choice):

Use ZSET

message:pending:<userId>

score = timestamp
value = messageId


👉 Why?

✔ Ordered delivery
✔ Pagination possible
✔ Replay safe

🧵 4. Conversation Cache (Perfect)
conversation:recent:<conversationId> → ZSET


✔ Keep last 50–100 messages only

ZADD conv:1 1710000000 msg1
ZREMRANGEBYRANK conv:1 0 -101

👥 5. Group Members (Add Optimization)
group:members:<groupId> → SET


👉 Add:

group:admins:<groupId>


👉 Why?

Permission checks fast
Avoid DB hit
📩 6. Message Status (Improve)

Instead of:

{ status: "delivered" }


👉 Use:

message:status:<msgId> → HASH

sent: timestamp
delivered: timestamp
read: timestamp


✔ Tracks full lifecycle

👁️ 7. Read Receipts (Perfect)
message:read:<msgId> → SET

🔔 8. Notification Queue (Improve)

LIST is okay, but:

👉 Better for scale:

notif:queue:<userId> → STREAM


✔ Reliable delivery
✔ Consumer groups
✔ Retry support

⚡ 9. Typing Indicator (Perfect)
SET typing:<convId>:<userId> 1 EX 5

🔒 10. Idempotency (Perfect — Interview Gold)
SET idempotency:msg:<msgId> 1 NX EX 600


👉 Prevent duplicate sends

🧠 🔥 Advanced FAANG-Level Additions (This is what makes you stand out)
1. Pub/Sub vs Queue (Important distinction)
❌ Pub/Sub problem:
Message lost if user offline
✅ Solution:
Use BOTH:
Redis Pub/Sub → real-time delivery
Redis ZSET/LIST → backup (pending queue)

2. Fanout Strategy (Group Messaging)

❗ Big interview topic

❌ Naive:

Send message to 1M users directly

✅ Smart:
Store once
Fanout async via workers
fanout:queue:<groupId>

3. Hot User Problem (Celebrities 🔥)

You mentioned this — good.

✅ Better solution:
Partition keys:
message:pending:celebrity:1
message:pending:celebrity:2

Load balance across shards
4. Redis Cluster (Scaling)

👉 Use:

Hash slot sharding
Consistent hashing
5. Memory Optimization (Very important)
Use:
LTRIM message:pending:101 0 100

And:
Compression (message IDs instead of full message)
Eviction policy:
allkeys-lru or volatile-lru
🚀 Final Production Architecture
Client (App)
   ↓
WebSocket Server
   ↓
Redis (Presence + Routing + Queue)
   ↓
Worker (Kafka / Queue Consumer)
   ↓
Database (Permanent storage)

🎯 Interview Killer Upgrades (Use THESE lines)

👉 “Redis is used for ephemeral state and routing, not persistence.”

👉 “We combine real-time Pub/Sub + durable queue to avoid message loss.”

👉 “Presence is maintained using heartbeat with TTL.”

👉 “We handle scale using sharding + partitioned keys + async fanout.”

⚡ Final Verdict

Your design = Already strong (8/10)
With these fixes = FAANG level (10/10) 🚀