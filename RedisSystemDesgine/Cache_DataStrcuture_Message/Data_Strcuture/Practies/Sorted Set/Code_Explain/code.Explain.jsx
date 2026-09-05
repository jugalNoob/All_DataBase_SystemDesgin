Yes. This is the best way to learn Redis commands. Below is the same style explanation for every important Sorted Set (ZSET) command.

Redis Sorted Set (ZSET)
Use Case: Leaderboard System

Suppose you are building a game.

User	Score
Jugal	100
Amit	200
Rahul	150



1. ZADD
Purpose

Add one or more members with scores.

Code
await redis.zAdd("leaderboard", [
  { score: 100, value: "Jugal" },
  { score: 200, value: "Amit" },
  { score: 150, value: "Rahul" }
]);
Redis stores

leaderboard


Amit    200

Rahul   150

Jugal   100

Redis automatically sorts members by score.

2. ZREM
Purpose

Remove a member from the leaderboard.

Code
await redis.zRem(
  "leaderboard",
  "Rahul"
);
Before
Amit    200
Rahul   150
Jugal   100
After
Amit    200
Jugal   100

Rahul is removed completely.

3. ZSCORE
Purpose

Get the score of a specific user.

Code
const score = await redis.zScore(
  "leaderboard",
  "Jugal"
);

console.log(score);
Output
100

Useful when you want to display a player's current score.

4. ZRANK
Purpose

Get the rank from the lowest score.

Code
const rank = await redis.zRank(
  "leaderboard",
  "Rahul"
);

console.log(rank);
Output
1
Ranking
0 → Jugal (100)
1 → Rahul (150)
2 → Amit (200)

Lowest score gets rank 0.

5. ZREVRANK
Purpose

Get the rank from the highest score.

Code
const rank = await redis.zRevRank(
  "leaderboard",
  "Rahul"
);

console.log(rank);
Output
1
Ranking
0 → Amit (200)
1 → Rahul (150)
2 → Jugal (100)

Highest score gets rank 0.

Perfect for leaderboards.

6. ZRANGE


Purpose

Get members between two ranks.

Code
const players = await redis.zRange(
  "leaderboard",
  0,
  2
);

console.log(players);
Output
["Jugal", "Rahul", "Amit"]

Ascending order.

Highest First
const players = await redis.zRange(
  "leaderboard",
  0,
  2,
  {
    REV: true
  }
);

console.log(players);
Output
["Amit", "Rahul", "Jugal"]

Used to show the Top Players.

7. ZINCRBY
Purpose

Increase a user's score.

Suppose Jugal wins another match.

Code
await redis.zIncrBy(
  "leaderboard",
  50,
  "Jugal"
);
Before
Jugal   100
Rahul   150
Amit    200
After
Amit    200
Jugal   150
Rahul   150

Redis automatically updates the ranking.

8. ZCARD


Purpose

Count total members.

Code
const total = await redis.zCard(
  "leaderboard"
);

console.log(total);
Output
3

Useful for:

Total players
Total products
Total ranked users



9. ZCOUNT
Purpose

Count users whose scores are between a range.

Code
const total = await redis.zCount(
  "leaderboard",
  100,
  180
);

console.log(total);
Output
2

Because

Jugal 100
Rahul 150

Both are between 100 and 180.

Useful for:

Count Bronze players
Count Silver players
Count Gold players
Analytics