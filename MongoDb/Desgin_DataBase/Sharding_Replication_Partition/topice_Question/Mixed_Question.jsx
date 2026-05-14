


Perfect 👍 I’ll give you mixed Basic → Mid → Mind-level interview Q&A from your topics (Consistency, Sharding, Replication, Availability, Failure, System Design).

🚀 🧠 Mixed System Design Q&A (Basic → Mind Level)
🔹 🟢 BASIC LEVEL (Easy Interview)
1. What is consistency?

👉 “Consistency means all users see the same correct data.”

2. What is replication?

👉 “Replication means copying data to multiple servers.”

3. What is sharding?

👉 “Sharding means splitting data into multiple parts across servers.”

4. What is availability?

👉 “Availability means system is always up and working.”

5. What is scalability?

👉 “Scalability means system can handle more users.”

🔹 🟡 MID LEVEL (Service Company Ready)
6. Why do we need replication?

👉 “To ensure data is available even if one server fails.”

7. What is difference between replication and sharding?

👉 “Replication copies data, sharding splits data.”

8. Why do we use sharding?

👉 “To handle large data and improve performance.”

9. What is eventual consistency?

👉 “Data becomes consistent after some delay.”

10. Where do we use eventual consistency?

👉 “In social media apps like Instagram likes and feeds.”

11. What is strong consistency?

👉 “All users see updated data immediately.”

12. What is read replica?

👉 “A copy of database used only for reading data.”

13. What is write concern?

👉 “It ensures data is written to required number of nodes.”

🔹 🔴 MIND LEVEL (FAANG Thinking 🔥)
14. What happens if replication lags?

👉 “Users may see old data (stale read), leading to eventual consistency.”

15. What is hotspot in sharding?

👉 “When one shard gets too much traffic compared to others.”

16. What is partition tolerance?

👉 “System continues working even if network splits between servers.”

17. When do we prefer strong consistency?

👉 “In banking and payment systems where correctness is critical.”

18. When do we prefer eventual consistency?

👉 “In social apps where speed is more important than immediate accuracy.”

19. What happens if primary node fails in replication?

👉 “A secondary node becomes primary using failover.”

20. What is majority write?

👉 “Write is successful only if majority nodes accept it.”

21. What is causal consistency?

👉 “Related actions must be seen in correct order everywhere.”

22. Why is caching important?

👉 “To reduce database load and improve response speed.”

23. What is DLQ in system design?

👉 “Dead Letter Queue stores failed messages for later processing.”

24. What is retry storm problem?

👉 “Too many retries overload system and cause failure.”

25. What is circuit breaker?

👉 “It stops calling a failing service to prevent system crash.”

🔥 BONUS MIND QUESTION (VERY IMPORTANT)
26. Design Instagram in one flow?

👉 “User request goes through load balancer → microservices → cache → Kafka → sharded database with replication → system uses retry, circuit breaker, and eventual consistency for feed updates.”

🧠 FINAL INTERVIEW SUMMARY

👉 If you understand this set, you cover:

Consistency models
Sharding + replication
Failure handling
Real system design thinking
FAANG-level basics
🚀 ONE-LINE MASTER MEMORY

“Distributed systems = trade-off between consistency, availability, and scalability using replication, sharding, caching, and failure handling patterns.”

🔥 IF YOU WANT NEXT STEP

I can give you: