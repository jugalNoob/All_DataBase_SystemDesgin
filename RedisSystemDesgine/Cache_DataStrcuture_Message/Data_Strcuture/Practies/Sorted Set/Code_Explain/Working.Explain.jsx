Use Case: Leaderboard System

Suppose you are building a game.

| User  | Score |
| ----- | ----- |
| Jugal | 100   |
| Amit  | 200   |
| Rahul | 150   |


Add Scores (ZADD)


import { createClient } from "redis";

const redis = createClient();

await redis.connect();

await redis.zAdd("leaderboard", [
  { score: 100, value: "Jugal" },
  { score: 200, value: "Amit" },
  { score: 150, value: "Rahul" }
]);

Redis stores:

leaderboard

Amit   200
Rahul  150
Jugal  100

Sorted automatically by score.



Get Top Players


const topPlayers = await redis.zRange(
  "leaderboard",
  0,
  2,
  {
    REV: true
  }
);

console.log(topPlayers);

Output:

["Amit", "Rahul", "Jugal"]


Get Score of a User  ::::::::: ----------- ::::::::::::::


const score = await redis.zScore(
  "leaderboard",
  "Jugal"
);

console.log(score);

Output:

100

Get Rank  ::::::::::::--------------->>>>


const rank = await redis.zRevRank(
  "leaderboard",
  "Rahul"
);

console.log(rank);

Output:

1

Meaning:

0 → Amit
1 → Rahul
2 → Jugal


Increase Score

User wins another match.   ::::::::: ---------  :::::::::::::::

await redis.zIncrBy(
  "leaderboard",
  50,
  "Jugal"
);

Now:

Amit   200
Jugal  150
Rahul  150


Remove User  :::::::: ------------ :::::::::::::

await redis.zRem(
  "leaderboard",
  "Rahul"
);


