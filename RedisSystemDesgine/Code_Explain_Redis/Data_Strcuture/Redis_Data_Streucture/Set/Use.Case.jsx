

🔹 Why SET is used?
1. Unique users
SADD online_users "user1"
SADD online_users "user2"

👉 No duplicates allowed.

2. Tags system
SADD post:1:tags "nodejs"
SADD post:1:tags "redis"
SADD post:1:tags "nodejs"

👉 Result:

{ "nodejs", "redis" }
3. Fast membership check
SISMEMBER users "jugal"

👉 Very fast check (O(1) averag


🧠 Real-World Use Cases
1️⃣ Like System (Most Common)
6

👉 Store unique users who liked a post

2️⃣ Online Users Tracking
5
online:users → {user1, user2, user3}

3️⃣ Tags / Categories
7
post:1:tags → {tech, nodejs, redis}

4️⃣ Mutual Friends (Advanced 🔥)

👉 Use:

SINTER user1:friends user2:friends

⚡ All Important Set Commands Table
