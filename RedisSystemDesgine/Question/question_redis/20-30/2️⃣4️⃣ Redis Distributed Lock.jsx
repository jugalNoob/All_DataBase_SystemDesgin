2️⃣4️⃣ Redis Distributed Lock

Used to prevent duplicate processing.

Example:

Worker A acquires lock
Worker B blocked

Command:

SET lock_key value NX EX 30