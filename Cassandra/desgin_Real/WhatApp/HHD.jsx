🚀 1. Requirements (Start like FAANG)
✅ Functional Requirements
1:1 messaging (real-time)
Group messaging
Message delivery status (sent, delivered, read)
Media sharing (images, videos)
Online/offline status
Notifications
⚡ Non-Functional Requirements
Ultra low latency (<100ms message delivery)
High availability (no downtime)
Massive scale (billions of messages/day)
Strong durability (messages never lost)
End-to-end encryption
🧠 2. High-Level Architecture
Client (Mobile App)
        ↓
Connection Layer (WebSocket)
        ↓
Chat Servers (Stateless)
        ↓
----------------------------------
| Message Queue (Kafka)          |
| Cache (Redis)                 |
| DB (Cassandra)                |
| Media Storage (S3)            |
----------------------------------

🔥 3. Core Design Idea (VERY IMPORTANT)

👉 WhatsApp is connection-oriented, not request-based.

❌ Not HTTP (request-response)
✅ Uses persistent connection (WebSocket / TCP)
📡 4. Connection Layer (Heart of WhatsApp)

Each user maintains a persistent connection:

User A  ───────┐
               ├── Chat Server
User B  ───────┘


👉 Technologies:

WebSocket
Custom TCP protocol (real WhatsApp)
🔥 Why persistent connection?

✔ No repeated handshake
✔ Instant message delivery
✔ Low latency

🧵 5. Message Flow (Step-by-Step)
📩 5.1 Send Message Flow
1. User A sends message
2. Message goes via WebSocket → Chat Server
3. Chat Server:
     - Assign messageId
     - Store in DB
     - Send to Kafka
4. Kafka routes to recipient server
5. Recipient server pushes to User B

📥 5.2 Receive Message Flow
1. User B is online
2. Message pushed instantly via connection
3. ACK sent back
4. Status updated (delivered/read)

🔁 6. Offline Handling (CRITICAL)
📴 If User B is offline:
1. Message stored in DB
2. Marked as "undelivered"
3. When user reconnects:
     → Fetch pending messages
     → Deliver


👉 Database:

Cassandra (high write throughput)
⚡ 7. Message Queue (Kafka)

👉 Use Apache Kafka

Why?

✔ Decouples sender & receiver
✔ Handles spikes
✔ Ensures reliability

🚀 8. Redis (Ultra-Fast Layer)

👉 Use Redis

🔥 Redis Use Cases
1. Online Status
online:user:<id> → true/false

2. Last Seen
lastseen:user:<id> → timestamp

3. Active Connections Mapping
user:<id> → serverId


👉 Helps route message to correct server

🧠 9. Database Design
📌 Messages Table
messageId
senderId
receiverId
content
timestamp
status

📌 Conversation Table
conversationId
participants[]
lastMessage

📌 Group Table
groupId
members[]
adminId

🔒 10. End-to-End Encryption (VERY IMPORTANT)

👉 WhatsApp uses:

Signal Protocol
Messages encrypted on sender side
Decrypted only on receiver side

👉 Server CANNOT read messages

🖼️ 11. Media Sharing Flow
1. Upload media → S3
2. Get URL
3. Send URL via message


👉 Storage:

Amazon S3
👥 12. Group Messaging Design
🔥 Approach: Fan-out on Write
User sends message to group
   ↓
Server sends to all members

⚠️ Problem:
Large group (1000 users)

👉 Solution:

Batch delivery
Kafka parallel consumers
🧨 13. Scaling Strategy (FAANG Level)
🔥 Horizontal Scaling
Multiple chat servers
Load balancer distributes connections
🔥 Sticky Sessions

👉 User stays connected to same server

🔥 Partitioning (Cassandra)
Partition key = conversationId

⚡ 14. Delivery Guarantees
✔ At-least-once delivery
Retry if failed
✔ Idempotency
Avoid duplicate messages
🔁 15. Message Status Flow
Sent → Delivered → Read

Example:
User A → sends message
   ↓
Server ACK → Sent ✔
   ↓
User B receives → Delivered ✔
   ↓
User B opens → Read ✔

🚀 16. Real-Time Features
🟢 Typing Indicator
User typing → event → Kafka → push to other user

🟢 Online Status
Managed via Redis


🧠 17. Failure Handling

| Component   | Strategy    |
| ----------- | ----------- |
| Chat Server | Reconnect   |
| Kafka       | Retry + DLQ |
| Redis       | Fallback    |
| DB          | Replication |



🎯 18. Final Architecture Summary
Client (WebSocket)
        ↓
Chat Server
        ↓
-------------------------
| Kafka (Messaging)     |
| Redis (State)         |
| Cassandra (Storage)   |
| S3 (Media)            |
-------------------------

💡 FAANG Interview Tips (VERY IMPORTANT)

If interviewer asks:

👉 “Hardest problem?”

Answer:
✔ Real-time delivery at scale
✔ Offline message sync
✔ Connection management
✔ Encryption

👉 “How to scale to 1 billion users?”

✔ Partition users
✔ Distributed chat servers
✔ Kafka buffering
✔ Redis for fast lookup

🔥 Want next level?