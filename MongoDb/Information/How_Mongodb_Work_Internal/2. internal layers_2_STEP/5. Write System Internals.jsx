🧠 5. Write System Internals (VERY IMPORTANT)

When you do:

db.users.insertOne()


MongoDB does:

Step-by-step write path:
1. Memory write

Document goes to RAM first

2. Journal (WAL - Write Ahead Log)

👉 Before disk write:

Operation logged

3. Data flush

WiredTiger flushes to disk later

⚡ Why journal exists:

👉 Crash recovery

If system crashes:

replay journal
restore data