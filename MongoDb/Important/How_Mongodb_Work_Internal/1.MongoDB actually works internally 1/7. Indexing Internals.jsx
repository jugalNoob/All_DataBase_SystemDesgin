🧠 7. Indexing Internals (VERY IMPORTANT)

MongoDB uses:

👉 B-Tree Index structure

How index works:

Instead of scanning:

O(n) full scan ❌


It uses:

O(log n) B-tree lookup ✅

Index flow:
Query → Index tree → pointer → document