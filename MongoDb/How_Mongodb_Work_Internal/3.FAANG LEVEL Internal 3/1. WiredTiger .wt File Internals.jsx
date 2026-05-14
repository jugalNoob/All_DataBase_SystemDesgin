🧠 1. WiredTiger .wt File Internals (Storage Engine Deep Dive)

MongoDB stores data in WiredTiger files, not documents.

📦 On disk structure:
WiredTiger.wt
WiredTigerHS.wt (history store)
collection-*.wt
index-*.wt

🧱 Inside a .wt file:
It is basically:

👉 A B+Tree stored on disk + pages + compression + metadata

🔥 Core components:
1. Page Types


| Type          | Meaning          |
| ------------- | ---------------- |
| Internal page | routing keys     |
| Leaf page     | actual documents |
| Overflow page | large documents  |



2. Page format

Each page contains:

[Header]
[Key-Value entries]
[Cell structure]
[Compression block]

⚡ Key idea:

👉 MongoDB does NOT read whole file
👉 It reads pages only (4KB–32KB chunks)

🧠 Write mechanism:
RAM → Page cache → Journal → Disk flush

🔥 Why WiredTiger is fast:
Page-level compression
LSM-like caching behavior
Concurrent reads/writes (no global lock)
Delta updates (not full rewrite)