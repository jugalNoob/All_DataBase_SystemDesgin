🧪 6. Test it
Run server:
node server.js

Connect:
telnet localhost 6379

Try:
SET name Jugal
SET age 22
GET name

Restart server:
node server.js


Now:

GET name → Jugal
GET age → 22


👉 Data survived crash = AOF working

🔥 7. What you just built (IMPORTANT)

You implemented:

✔ In-memory database (RAM store)
✔ Append-only file (durability log)
✔ Command replay system
✔ Crash recovery engine
✔ Write-ahead logging behavior
🧠 8. How real Redis differs

Real Redis adds:

🚀 Performance upgrades
buffered AOF (not direct fsync)
async disk flush
multi-threaded I/O (modern versions)
🚀 Format

Instead of JSON:

RESP binary protocol:
*2
$3 SET
$4 name
$5 Jugal

🚀 Optimization
AOF rewrite (compaction)
pipelined writes
background fsync