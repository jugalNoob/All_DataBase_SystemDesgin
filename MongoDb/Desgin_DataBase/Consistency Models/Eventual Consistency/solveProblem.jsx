Great question 🔥 — this is a real production problem and interviewers LOVE this.

You’re right:

Primary = 20
Secondary = 10 ❌ (delay)
→ Eventual Consistency issue


Now let’s see how real systems solve this 👇

🧠 1. READ FROM PRIMARY (Simple Fix)
✅ Idea
After write → always read from primary

Flow
POST → Primary (update = 20)
GET → Primary (always correct)

👍 Pros
✔ Always correct data

👎 Cons
❌ High load on primary
❌ Not scalable

🧠 2. READ-AFTER-WRITE CONSISTENCY (SMART FIX)
✅ Idea
If user just wrote → force read from primary
Else → read from secondary

Flow
User writes data
    ↓
Next request → primary
Later requests → secondary

🔥 Real use
✔ Profile update
✔ Posting content

🧠 3. DELAY READ (WAIT STRATEGY)
✅ Idea
Wait few ms before reading

Flow
Write → wait 100ms → read

👍 Pros
✔ Simple

👎 Cons
❌ Not reliable always

🧠 4. VERSIONING / TIMESTAMP CHECK
✅ Idea
Check if secondary has latest version

Flow
Primary version = 20 (v2)
Secondary = v1 ❌

→ fetch from primary instead

👍 Pros
✔ Smart consistency

🧠 5. WRITE-THROUGH CACHE (VERY POWERFUL)
✅ Idea
Update cache immediately on write

Flow
Write → DB + Redis updated instantly
Read → Redis (latest data)

👍 Pros
✔ Fast + consistent

🧠 6. STICKY SESSION (USER-BASED)
✅ Idea
Same user → always hits same node

Flow
User A → Primary or specific replica

🧠 7. QUORUM (ADVANCED)
✅ Idea
Read from multiple replicas

Example
3 replicas:
Read from 2 → pick latest

🔥 REAL-WORLD STRATEGY (IMPORTANT)

Companies don’t use just one:

✔ Critical data → Primary read
✔ Normal data → Secondary read
✔ Recent writes → Read-after-write
✔ High speed → Cache (Redis)

📊 SIMPLE VISUAL
          WRITE
            ↓
        Primary (20)
            |
        (delay)
            ↓
      Secondary (10 ❌)

Solutions:
✔ Read Primary
✔ Use Cache
✔ Smart routing

🎯 PERFECT INTERVIEW ANSWER

“Replication delay causes stale reads in secondary replicas. This can be handled using strategies like read-after-write consistency, reading from primary for critical operations, using caching for fast access, or quorum-based reads in distributed systems.”

💡 Easy Memory Trick
Problem → Delay  
Solution → Smart Read
