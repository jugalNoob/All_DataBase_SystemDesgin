Perfect 🔥 — here are 50+ advanced MongoDB interview questions (real backend + system design level).
I’ve grouped them so you can revise smartly 👇

🚀 🟢 ADVANCED QUERY & AGGREGATION (Core)


1. Difference between $group and $bucket

👉 $group = dynamic grouping
👉 $bucket = fixed ranges

2. When to use $bucketAuto

👉 When you don’t know ranges (auto distribution)



3. Explain $facet with real use case

👉 Multiple outputs (pagination + total count)



4. How $lookup works internally

👉 Left outer join → can be expensive (loads data into memory)



5. Difference between $lookup and embedding

👉 $lookup = normalized
👉 embedding = denormalized (faster reads)



6. What is $unwind and its impact

👉 Breaks arrays → increases documents (can explode data)



7. Difference between $push and $addToSet

👉 $push = duplicates allowed
👉 $addToSet = unique values

8. What is $project vs $addFields

👉 $project = reshape/remove fields
👉 $addFields = add new fields



9. How does $match use indexes

👉 Only when it’s first stage

10. Can aggregation use indexes?

👉 Yes, if $match and $sort are early



🟡 INDEXING & PERFORMANCE
11. What is a covered query

👉 Query satisfied using only index (no document fetch)



12. Explain compound index order importance

👉 Order = equality → range → sort

13. What is index intersection

👉 MongoDB uses multiple indexes together

14. What is partial index

👉 Index only subset of documents

15. What is TTL index

👉 Auto-delete documents after time

16. Why too many indexes are bad

👉 Slows writes (insert/update)

17. How to check query performance
.explain("executionStats")

18. Difference between COLLSCAN vs IXSCAN

👉 COLLSCAN = full scan ❌
👉 IXSCAN = index scan ✅

19. What is multikey index

👉 Index on array fields

20. When index is not used

👉 Wrong order, low selectivity, functions used

🔵 PAGINATION & SCALABILITY
21. Problem with .skip()

👉 O(n) scan → slow for large data

22. Cursor-based pagination
{ _id: { $gt: lastId } }

23. When to use $facet in pagination

👉 When need data + count together

24. Two-query vs $facet approach

👉 2-query = faster
👉 $facet = single response

25. How to paginate sorted data

👉 Use index + cursor

🟣 DATA MODELING (VERY IMPORTANT)
26. Embedding vs Referencing

👉 Embed → fast reads
👉 Reference → scalable updates

27. When to embed data

👉 Small, frequently accessed together

28. When to use referencing

👉 Large or frequently updated data

29. One-to-many modeling

👉 Embed (small) or reference (large)

30. Many-to-many modeling

👉 Use references

🔴 REAL-WORLD SYSTEM DESIGN
31. How to design Instagram feed in MongoDB

👉 Precompute + cache (avoid heavy queries)

32. How to design notification system

👉 Use capped collection / queue

33. How to handle 1M reads/sec

👉 Index + Redis cache

34. How to avoid hot collections

👉 Sharding

35. What is sharding

👉 Horizontal scaling (split data)

36. Shard key selection

👉 High cardinality + evenly distributed

37. What is replication

👉 Multiple copies for availability

38. Primary vs Secondary

👉 Primary = writes
👉 Secondary = reads

39. Read preference

👉 Control where reads go

40. Write concern

👉 Control write acknowledgment

🟠 PIPELINE OPTIMIZATION
41. Why $match should be first

👉 Reduce data early

42. Why $project early

👉 Reduce payload size

43. When $lookup becomes slow

👉 Large collections without index

44. How to optimize $lookup

👉 Index join fields

45. Memory limit in aggregation

👉 100MB per stage

46. What is allowDiskUse

👉 Enables disk for large pipelines

47. Why $unwind is dangerous

👉 Data explosion

48. How $sort impacts performance

👉 Needs index or uses memory

49. When aggregation is slower than .find()

👉 Simple queries (overhead)

50. How to optimize large pipelines

👉 Filter → project → join → group → limit

🧠 BONUS (TRICK QUESTIONS)
51. Is $match faster than .find()?

👉 No — similar, but .find() is lighter

52. Can MongoDB replace SQL joins?

👉 Yes, but not always efficiently

53. Why MongoDB is good for read-heavy apps

👉 Flexible schema + indexing

54. Biggest mistake developers make

👉 Using aggregation for everything

55. When NOT to use MongoDB

👉 Heavy relational joins, strict transactions

🔥 FINAL INTERVIEW MASTER ANSWER

👉 If interviewer asks anything:

“I design MongoDB queries using proper indexing, prefer simple queries when possible, use aggregation for analytics, avoid large skips, and optimize pipelines by filtering early and reducing data size.”

🚀 If you want next level