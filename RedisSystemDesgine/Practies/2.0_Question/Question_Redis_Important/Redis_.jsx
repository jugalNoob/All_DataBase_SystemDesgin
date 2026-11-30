🟢 Beginner Redis Questions


1. What is Redis?

Redis is a very fast in-memory data store used to store data

 temporarily or quickly access frequently used data.

2. Why do we use Redis?

We use Redis for:
Caching
Sessions
Counters
Queues
Pub/Sub
Rate limiting


3. Is Redis a database or cache?

Redis is a data store/database,
but it is very commonly used as a cache.

4. Redis vs MongoDB?

| Redis                        | MongoDB                             |
| ---------------------------- | ----------------------------------- |
| Mainly stores data in memory | Stores data primarily on disk       |
| Very fast                    | Comparatively slower                |
| Key-value/data structures    | Document database                   |
| Good for cache               | Good for permanent application data |




5. Why is Redis very fast?

Because Redis keeps frequently accessed data in RAM 
(memory), so it does not need to read from disk for every operation.

6. What does in-memory mean?

In-memory means data is stored in RAM.

Example:

Redis → RAM → Very Fast
MongoDB → Disk → Comparatively slower


7. What are the main Redis data types?
String
List
Set
Hash
Sorted Set

Example:

String → "Jugal"
List   → [10, 20, 30]
Set    → {10, 20, 30}
Hash   → {name: "Jugal", age: 25}


8. What is a Redis key?

A key is the name used to identify stored data.

Key              Value
"user:name"  →   "Jugal"

Here, user:name is the key.

9. How do you set and get a value in Redis?


SET name "Jugal"

Get the value:

GET name

Result:

"Jugal"

Simple flow:

SET name "Jugal"
        ↓
Redis
        ↓
GET name
        ↓
"Jugal"


What is TTL in Redis?

What happens when a Redis key expires?

What is SETEX?

What is DEL?

What is EXISTS?

What is INCR and DECR?

1 . 
what 
