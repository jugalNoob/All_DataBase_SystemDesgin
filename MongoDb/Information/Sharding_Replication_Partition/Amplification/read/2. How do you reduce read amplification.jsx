2. How do you reduce read amplification?
Solution 1: Create a suitable index
Without an index, MongoDB may perform a collection scan.
// Create an index
db.users.createIndex({ email: 1 });


Then query:
const user = await User.findOne({
  email: "jugal@example.com"
});


The index helps MongoDB locate the matching document without scanning the entire collection in typical cases.

You can verify the query plan:
db.users.find({
  email: "jugal@example.com"
}).explain("executionStats");


Look at totalDocsExamined and nReturned. If the query returns one document but examines thousands, investigate the index and query plan.
Solution 2: Use Redis caching
If the same user or product is requested repeatedly, Redis can avoid repeated MongoDB reads.
const key = `user:${email}`;

const cached = await redisClient.get(key);

if (cached) {
  return res.json(JSON.parse(cached));
}

const user = await User.findOne({ email });

if (!user) {
  return res.status(404).json({
    message: "User not found"
  });
}

await redisClient.set(
  key,
  JSON.stringify(user),
  { EX: 60 }
);

res.json(user);


This reduces database read load for cache hits. Redis doesn't fix the underlying query plan; it avoids running that query for repeated requests while the cached result is valid.
Solution 3: Read only the fields you need
Instead of fetching every field:
const users = await User.find();


Request only the fields required:
const users = await User.find()
  .select("name email");


This reduces the amount of data returned and transferred. It may not reduce the number of documents examined, so an appropriate index may still be needed.