9️⃣ Distributed Lock

| Question                          | Answer                                                                                                                           |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **What is a Distributed Lock?**   | A mechanism that allows only one process/server to perform a critical operation at a time across multiple application instances. |
| **Why use it with caching?**      | To prevent multiple servers from rebuilding the same cache simultaneously.                                                       |
| **Example technology?**           | Redis-based locking, including Redlock in appropriate scenarios.                                                                 |
| **What problem does it prevent?** | Cache stampede/thundering herd during cache rebuilding.                                                                          |
Server A ──► LOCK ✅ ──► DB ──► Redis
Server B ──► LOCK ❌
Server C ──► LOCK ❌
Server D ──► LOCK ❌