🧠 Where Redis SET is used in System Design
🔥 1. Unique data tracking (MOST COMMON)
Use case:
Unique users
Unique visitors
Unique email IDs
Unique sessions
Example:
SADD unique_users user1
SADD unique_users user2

👉 Why SET?

No duplicates allowed automatically
👥 2. Social media friend systems
Use case:
Facebook friends
Instagram followers
LinkedIn connections
Example:
SADD user:1:friends user2
SADD user:1:friends user3
Operations:
SINTER → mutual friends
SUNION → all friends
SDIFF → non-common friends
🔥 3. Recommendation systems (very important)
Use case:
People You May Know
Product recommendations
Content suggestions
Example:
User A friends → {B, C}
User B friends → {D, E}

👉 Recommendation = friends of friends (SET traversal)

📊 4. Analytics (unique counting)
Use case:
Unique daily visitors (UV)
Unique clicks
Unique IP tracking
Example:
SADD daily:2026-06-04 user1
SADD daily:2026-06-04 user2

👉 Then:

SCARD daily:2026-06-04

✔ gives unique users count

🎯 5. Tagging systems
Use case:
Blog tags
Product categories
Video tags (YouTube style)
Example:
SADD post:1:tags "nodejs"
SADD post:1:tags "redis"

👉 Use:

SINTER → find posts with common tags
🚀 6. Access control / permissions
Use case:
Role-based access (RBAC)
Admin/User permissions
Example:
SADD role:admin "create_user"
SADD role:admin "delete_user"

👉 Check permission:

SISMEMBER role:admin "delete_user"
🎮 7. Gaming systems
Use case:
Online players
Active rooms
Guild members
Example:
SADD game:room1 players user1
🔥 8. Real-time online users tracking
Use case:
WhatsApp online users
Chat apps
Live streaming viewers
Example:
SADD online_users user1

👉 Remove when offline:

SREM online_users user1


⚡ Why SET is powerful in system design?


| Feature            | Benefit                      |
| ------------------ | ---------------------------- |
| Unique data        | No duplicates                |
| Fast operations    | O(1) average                 |
| Set math           | Union / Intersection / Diff  |
| Real-time tracking | Online users, sessions       |
| Scalable           | Works in distributed systems |




🧠 Interview Gold Answer

Redis SET is used in system design when we need to store unique items and perform fast set operations like union, intersection, and difference. It is commonly used in social networks, recommendation systems, analytics, tagging systems, and real-time user tracking.

🔥 Simple Memory Trick

Think SET = "Unique + Relationship + Analysis"

Unique → users, sessions
Relationship → friends, followers
Analysis → mutual, trends