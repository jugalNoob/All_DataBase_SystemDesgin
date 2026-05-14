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


| Command   | Meaning                 | Code Example            |
| --------- | ----------------------- | ----------------------- |
| sAdd      | Add member(s)           | `sAdd(key, value)`      |
| sMembers  | Get all members         | `sMembers(key)`         |
| sRem      | Remove member           | `sRem(key, value)`      |
| sIsMember | Check member exists     | `sIsMember(key, value)` |
| sCard     | Count members           | `sCard(key)`            |
| sDiff     | Difference between sets | `sDiff(key1, key2)`     |
| sInter    | Intersection (common)   | `sInter(key1, key2)`    |
| sUnion    | Union of sets           | `sUnion(key1, key2)`    |
| sPop      | Remove random member    | `sPop(key)`             |
