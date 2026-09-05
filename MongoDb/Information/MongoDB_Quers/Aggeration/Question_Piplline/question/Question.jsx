Perfect 🔥 — let’s build MongoDB Aggregation interview questions from basic → advanced → real-world so you can master it 🚀

🧠 1. Basic Level (Foundation)

What is Aggregation Pipeline in MongoDB?

What is the purpose of $match stage?

Difference between $match and find()?

What does $project do?

What is $group and how is it used?

What is $sort in aggregation?

What is $limit and $skip?

What does $unwind do?

⚡ 2. Medium Level (Core Understanding)

What is the difference between $group and $project?

How does $unwind work with arrays?

What is $lookup and how does it perform joins?

Difference between $lookup and SQL JOIN?

What is $facet and when do you use it?

What is $bucket and $bucketAuto?

What is $addFields vs $project?

How does $map work in aggregation?

🔥 3. Advanced Level (Interview Focus)

How do you optimize aggregation pipelines for performance?

What is the role of indexes in aggregation?

Why should $match be used early in the pipeline?

What is pipeline reordering optimization?

What is the difference between $merge and $out?

How does $lookup affect performance at scale?

What is a covered aggregation query?

How do you handle large datasets in aggregation?

🚀 4. Real-World Scenario Questions

Write a pipeline to:

👉 Count users per country

Write a pipeline to:

👉 Find top 5 users with highest age

Write a pipeline:

👉 Join users and orders collection using $lookup

Write a pipeline:

👉 Flatten array of hobbies using $unwind

Write a pipeline:

👉 Group users and calculate average age

Write a pipeline:

👉 Filter users (age > 25) and sort by latest

🧠 5. Debug / Optimization Questions

Your aggregation is slow. What steps will you take?

$lookup is taking too long. How do you optimize it?

How do you use .explain() with aggregation?

When should you avoid $unwind?

How do you reduce memory usage in aggregation?

🔥 6. Expert Level (FAANG Style)

Design an aggregation pipeline for:

👉 Instagram feed (posts + likes + comments)

How would you handle:
👉 10 million records aggregation efficiently?

When would you move aggregation logic to:

👉 application layer (Node.js)?

How do you combine:


👉 $facet + $group + $lookup in one pipeline?

Explain full pipeline optimization strategy step-by-step

🎯 Bonus Coding Question

👉 Write this:

// Find users from "IN", age > 20,
// group by country,
// return total users,
// sorted by count desc
