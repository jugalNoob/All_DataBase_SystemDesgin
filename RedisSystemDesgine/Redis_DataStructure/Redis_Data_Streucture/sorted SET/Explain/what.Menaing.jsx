🔥 Redis Sorted Set (ZSET) — Meaning (Simple)

A Sorted Set (ZSET) in Redis is:

A collection of unique values, where each value has a score, and Redis keeps everything automatically sorted by that score.

🧠 Simple idea

Think like this:

Player → Score
A → 50
B → 80
C → 30

Redis stores it as a SET, but:

👉 It always keeps it sorted by score



🧠 Interview definition

Redis Sorted Set (ZSET) is a data structure that 
stores unique elements with a score and automatically
 maintains them in sorted order based on the score.
  It is widely used in leaderboards, ranking systems,
   and time-based scheduling.

🔥 Easy memory trick

👉 SET = unique
👉 ZSET = unique + ranking (score)