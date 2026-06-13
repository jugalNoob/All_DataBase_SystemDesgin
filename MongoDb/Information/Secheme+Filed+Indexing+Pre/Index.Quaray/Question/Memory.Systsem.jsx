🧠 1. Does indexing use memory system?
✅ YES

MongoDB index is stored in memory + disk (WiredTiger storage engine).

👉 So index is NOT just disk
👉 It is actively used in memory for fast queries




⚡ 2. How MongoDB memory + index actually works

MongoDB has 3 important layers:

1. RAM (Working memory)
2. Index data (B-Tree structure)
3. Disk storage (WiredTiger files)




🚀 Flow when you use index:
Query:
db.users.find({ age: 25 })
Steps:
MongoDB checks index in RAM (if cached)
Uses B-Tree index structure
Finds matching document pointers
Fetches documents from disk (if needed)
🧠 3. Important concept: Index is NOT deleted automatically
❌ Wrong idea:

“Memory system deletes index automatically”

✅ Correct:

Index is permanent until you drop it manually

⚡ 4. Does MongoDB remove index from memory?

👉 NO automatic deletion

But MongoDB can:

Evict index pages from RAM (LRU cache)


Reload them when needed


🔥 5. Important concept: RAM is cache, not storage

MongoDB uses:

✔ WiredTiger Cache (default ~50% RAM)

It stores:

frequently used index pages

hot documents


Example:

If index is large:

100MB index

50MB fits in RAM cache

50MB stays on disk

MongoDB will:

keep hot part in memory


load rest when required


🧠 6. Does indexing increase memory usage?


✔ YES (important interview point)

Index affects:

RAM usage ↑
Disk usage ↑
Write performance ↓


⚡ 7. Why memory increases with index?

Because MongoDB stores:

B-tree structure

sorted keys


pointers to documents

Example:

{ email: 1 }

Index stores:

a@gmail.com → doc1
b@gmail.com → doc2
c@gmail.com → doc3


🚀 8. Does index delete automatically?
❌ NO

Index will remain until:

db.users.dropIndex({ age: 1 })

or:

db.users.dropIndexes()


🧠 9. What MongoDB CAN remove automatically?

MongoDB only removes:

✔ Data (TTL index)


expireAfterSeconds: 3600

👉 This deletes DOCUMENTS, NOT index

🔥 10. Memory behavior with indexing (important)


✔ Case 1: Small dataset

index fully in RAM

very fast

✔ Case 2: Large dataset


part index in RAM

rest on disk

slower if cache miss

⚡ 11. Real interview insight


❓ Does index always improve performance?

👉 No

Because:

if index too big → RAM pressure
cache misses → disk I/O slow
write becomes slower
🧠 12. Key mental model
Index = permanent sorted structure
RAM = cache for index + data
MongoDB = uses both for speed
🚀 13. Simple analogy

Think like this:

📚 Database = full library
📖 Index = book index page
🧠 RAM = table where librarian keeps active pages

👉 Index is NOT deleted
👉 RAM only temporarily stores parts of it

🔥 14. One-line interview answer

👉 “MongoDB index is a persistent B-tree structure stored on disk and partially cached in RAM; it is not deleted automatically by the memory system, only evicted from cache when not frequently used.”