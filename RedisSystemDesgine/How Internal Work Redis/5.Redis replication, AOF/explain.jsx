Good—this is where Redis stops being “a tool” and becomes a real storage engine design problem.

We’ll go deep into:

🔁 Replication internals
🧾 AOF (Append Only File) structure
🧠 How Redis replays data on restart
⚙️ What actually gets written to disk byte-by-byte

All based on Redis internals.

🔁 1. Redis Replication Internals (Master → Replica)
🧠 Core idea

Redis replication is:

command stream replication (not data replication)

That means:

Master does NOT send snapshots continuously
It sends write commands
🏗️ Architecture
        Client
          |
       MASTER
     /   |    \
Replica Replica Replica

⚙️ Step-by-step replication flow
1. Replica connects
REPLICA → MASTER: SYNC request

2. Master creates snapshot (RDB)
Master freezes dataset momentarily
Creates snapshot file (RDB)
3. Full sync phase
MASTER → Replica: RDB file


Replica loads full dataset into memory.

4. Incremental sync (real-time)

After snapshot:

Every write command is streamed:
SET user:1 A
DEL key
INCR counter

🧠 Key insight

Redis replication is:

✔ Async
✔ Command-based
✔ Event stream replication

Not:
❌ row-based
❌ log-based WAL like databases

🧾 2. AOF (Append Only File) Internals

Now the most important part.

Redis AOF = durability log

📦 What is AOF?

AOF is:

A file that logs EVERY write command in order

🧠 Think of it like:
Redis = RAM state
AOF = replayable command history

🧾 3. AOF File Structure (REAL FORMAT)

AOF is stored in RESP protocol format (text/binary hybrid).

Example AOF file:

*2
$3
SET
$7
user:1
$5
Jugal

*2
$3
SET
$7
user:2
$3
ABC

🔍 Breakdown
Command 1: SET user:1 Jugal
*2              → 2 elements in command
$3 SET          → command name
$7 user:1       → key
$5 Jugal        → value

Command 2: SET user:2 ABC

Same structure repeated.

🧠 4. Why this format?

Because:

✔ Easy to replay
✔ Append-only (fast disk writes)
✔ No parsing complexity like SQL logs
✔ Safe crash recovery

⚙️ 5. AOF write pipeline (VERY IMPORTANT)

When you run:

SET name Jugal


Redis does 3 things:

Step 1: Execute in memory
RAM → update hash table

Step 2: Append to AOF buffer
AOF buffer:
*3
$3
SET
$4
name
$5
Jugal

Step 3: Flush to disk

Depends on policy:

fsync policies:

| Mode     | Behavior                        |
| -------- | ------------------------------- |
| always   | every write → disk (slow, safe) |
| everysec | flush every 1 sec (default)     |
| no       | OS handles it                   |


🔁 6. AOF Rewrite (CRITICAL OPTIMIZATION)

Problem:

AOF keeps growing:

SET A 1
SET A 2
SET A 3
SET A 4


Redundant history.

Solution: AOF rewrite

Redis creates compact version:

SET A 4

How rewrite works:
1. Fork process
parent continues serving requests
child builds new AOF
2. Child scans memory
converts state → minimal commands
3. New file replaces old AOF
🧠 7. Replication + AOF together (REAL SYSTEM)

In production:

MASTER:
  RAM (source of truth)
  AOF (durability log)
  Replication stream (real-time sync)

Flow:
Client write
   ↓
RAM update
   ↓
AOF append
   ↓
Replica stream send

🔥 8. Restart recovery process

When Redis restarts:

Step 1: Load AOF file
read line by line
replay commands

Step 2: rebuild memory
SET A 1
SET B 2
DEL A


→ reconstruct final state

⚡ 9. AOF vs RDB (important comparison)



| Feature        | AOF      | RDB             |
| -------------- | -------- | --------------- |
| Format         | commands | binary snapshot |
| durability     | high     | medium          |
| size           | large    | small           |
| speed recovery | slower   | faster          |



🧠 10. Why Redis uses both

Redis often uses:

RDB + AOF hybrid mode


So:

RDB → fast restart
AOF → no data loss
🚀 11. Deep internals summary (FAANG answer)

Redis replication + AOF works like this:

Redis executes commands in memory, logs them in an append-only file (RESP format), periodically flushes them to disk, and streams the same commands asynchronously to replicas for replication. On restart, Redis rebuilds state by replaying the AOF file sequentially.

💡 12. Mental model

Think of Redis like:

        RAM (live DB)
           ↑
   command log (AOF)
           ↑
 replication stream → replicas

🔥 If you want next level

I can go even deeper into:

🔥 Option E

👉 Redis fork() internals (why AOF rewrite doesn’t block server)

🔥 Option F

👉 How Redis achieves zero-downtime replication resync

🔥 Option G

👉 Build your own AOF engine in Node.js (mini Redis storage engine)