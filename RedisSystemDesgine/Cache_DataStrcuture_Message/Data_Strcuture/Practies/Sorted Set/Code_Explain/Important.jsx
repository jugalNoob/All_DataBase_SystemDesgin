Excellent question. The confusion is between how Redis stores data and how you choose to retrieve it.

When you add data:

await redis.zAdd("leaderboard", [
  { score: 100, value: "Jugal" },
  { score: 200, value: "Amit" },
  { score: 150, value: "Rahul" }
]);

The scores are:

Jugal → 100
Amit  → 200
Rahul → 150
Internally, Redis keeps them sorted by score:
Jugal   100
Rahul   150
Amit    200

Ascending order (lowest → highest) is the natural order of a Sorted Set.

Why did I show this?
Amit    200
Rahul   150
Jugal   100

Because leaderboards usually display the highest score first. That is not the storage order—it is the result of using the REV option (or ZREVRANGE in older Redis versions).

Example:

await redis.zRange(
  "leaderboard",
  0,
  2,
  {
    REV: true
  }
);

Output:

Amit
Rahul
Jugal
Without REV
await redis.zRange(
  "leaderboard",
  0,
  2
);

Output:

Jugal
Rahul
Amit

Scores:

Jugal   100
Rahul   150
Amit    200
With REV: true
await redis.zRange(
  "leaderboard",
  0,
  2,
  {
    REV: true
  }
);

Output:

Amit
Rahul
Jugal

Scores:

Amit    200
Rahul   150
Jugal   100