Here’s a complete Redis ZSET (Sorted Set) guide with all important commands + simple explanation + examples + table 🚀

🧠 What is ZSET (Sorted Set)?

A Redis ZSET stores unique values with a score, and automatically sorts them by score.

Example:

A → 50
B → 20
C → 80

Sorted order:

B (20)
A (50)
C (80)
🔥 Redis ZSET Commands (Full List)
🟢 1. ZADD → Add value with score
ZADD leaderboard 100 "jugal"
ZADD leaderboard 200 "rahul"

👉 Meaning:

Add value with score

✔ Score decides ranking

🔵 2. ZRANGE → Get values (low → high)
ZRANGE leaderboard 0 -1 WITHSCORES

👉 Meaning:

Get all values in ascending order

Output:

jugal 100
rahul 200
🔴 3. ZREVRANGE → Get values (high → low)
ZREVRANGE leaderboard 0 -1 WITHSCORES

👉 Meaning:

Get highest score first (ranking)

Output:

rahul 200
jugal 100
🟡 4. ZSCORE → Get score of a member
ZSCORE leaderboard "jugal"

👉 Output:

100
🟣 5. ZINCRBY → Increase score
ZINCRBY leaderboard 50 "jugal"

👉 Meaning:

Add +50 to existing score

✔ Used in:

likes
points
gaming score
🔵 6. ZREM → Remove member
ZREM leaderboard "jugal"

👉 Meaning:

Delete value from ZSET

🟢 7. ZCARD → Count elements
ZCARD leaderboard

👉 Meaning:

Total number of members

🟠 8. ZRANK → Get rank (low → high)
ZRANK leaderboard "rahul"

👉 Meaning:

Position of member (ascending order)

🔴 9. ZREVRANK → Get rank (high → low)
ZREVRANK leaderboard "rahul"

👉 Meaning:

Rank in leaderboard (highest score first)

🟡 10. ZRANGEBYSCORE → Filter by score range
ZRANGEBYSCORE leaderboard 50 200

👉 Meaning:

Get values between score 50 and 200

🟣 11. ZREMRANGEBYSCORE → Remove by score range
ZREMRANGEBYSCORE leaderboard 0 50

👉 Meaning:

Delete all members with score 0–50

🟢 12. ZCOUNT → Count in score range
ZCOUNT leaderboard 50 200

👉 Meaning:

Count members between score range


