Perfect—this is top-tier system design knowledge 🔥
A strong Redis key design for chat systems (like WhatsApp) shows you understand real-time systems, routing, and scale.

Let’s design this like a FAANG engineer.

🚀 1. Core Principles (VERY IMPORTANT)

Before keys:

✅ Rules
Keep keys predictable + structured
Optimize for O(1) reads/writes
Separate ephemeral vs persistent data
Use correct Redis DS:
STRING → flags/counters
SET → membership
HASH → object
ZSET → ordering
LIST → queue
🧠 2. Key Naming Pattern
<service>:<entity>:<id>:<extra>


Example:

chat:online:user:101
chat:msg:pending:101

🔥 3. WhatsApp-Level Redis Keys
🟢 3.1 Online Presence (CRITICAL)
presence:online:<userId>


👉 Type: STRING / BOOLEAN

presence:online:101 → true

🕒 Last Seen
presence:lastseen:<userId>

presence:lastseen:101 → 1710000000

📡 3.2 Connection Routing (MOST IMPORTANT)
connection:user:<userId>


👉 Type: HASH

connection:user:101
{
  socketId: "abc123",
  serverId: "server-2"
}

🔥 Why?

✔ Route message to correct server instantly
✔ Avoid broadcasting

💬 3.3 Pending Messages Queue (Offline Users)
message:pending:<userId>


👉 Type: LIST

LPUSH message:pending:101 msg1
LPUSH message:pending:101 msg2

Flow:
User offline → store messages
User online → deliver + delete

🧵 3.4 Conversation Recent Messages (Optional Cache)
conversation:recent:<conversationId>


👉 Type: ZSET

messageId → timestamp

Use:
Fast chat loading
Pagination
👥 3.5 Group Members Cache
group:members:<groupId>


👉 Type: SET

group:members:500 = {101, 102, 103}

📩 3.6 Message Status Tracking
message:status:<messageId>


👉 Type: HASH

{
  status: "delivered",
  timestamp: 1710000000
}

👁️ 3.7 Read Receipts
message:read:<messageId>


👉 Type: SET

{user1, user2}

🔔 3.8 Notification Queue
notif:queue:<userId>


👉 Type: LIST

⚡ 3.9 Typing Indicator (Real-time)
typing:<conversationId>:<userId>


👉 Type: STRING

👉 TTL: 5–10 seconds

🔒 3.10 Idempotency (VERY IMPORTANT)
idempotency:msg:<messageId>


👉 Type: STRING

👉 TTL: short (5–10 min)

⚡ 4. TTL Strategy (INTERVIEW GOLD)
⏳ Expiring Keys


| Key              | TTL                     |
| ---------------- | ----------------------- |
| presence:online  | few seconds (heartbeat) |
| typing           | 5–10 sec                |
| pending messages | until delivered         |
| idempotency      | 5–10 min                |



❗ Non-expiring
group:members
connection mapping (active only)
🧨 5. Scaling Problems + Solutions
❌ Problem 1: Millions of connections

👉 Solution:

Shard Redis by userId

❌ Problem 2: Hot users (celebrities)

👉 Solution:

Use multiple shards
Partition keys:
message:pending:<userId>:<shardId>

❌ Problem 3: Memory explosion

👉 Solution:

✔ Limit list size

LTRIM message:pending:101 0 100


✔ Use eviction policy:

volatile-lru

🔥 6. Advanced Patterns (FAANG LEVEL)
🧠 A. Pub/Sub for real-time
channel:user:<userId>


👉 Push messages instantly

🧠 B. Distributed Lock
lock:conversation:<id>


👉 Prevent race conditions

🧠 C. Write-through Cache
Update Redis + DB together
🚀 7. Final Redis Key Architecture
Redis
 ├── presence:online:<userId>        (STRING)
 ├── presence:lastseen:<userId>      (STRING)
 ├── connection:user:<userId>        (HASH)
 ├── message:pending:<userId>        (LIST)
 ├── conversation:recent:<id>        (ZSET)
 ├── group:members:<groupId>         (SET)
 ├── message:status:<msgId>          (HASH)
 ├── message:read:<msgId>            (SET)
 ├── notif:queue:<userId>            (LIST)
 ├── typing:<convId>:<userId>        (STRING + TTL)
 └── idempotency:msg:<msgId>         (STRING)

🎯 8. Interview Killer Points

If interviewer asks:

👉 “Why Redis?”

✔ Real-time presence
✔ Fast routing
✔ Handles millions of connections

👉 “Hardest part?”

✔ Connection mapping
✔ Offline message queue
✔ Memory optimization

👉 “How to scale?”

✔ Sharding
✔ TTL cleanup
✔ Data partitioning