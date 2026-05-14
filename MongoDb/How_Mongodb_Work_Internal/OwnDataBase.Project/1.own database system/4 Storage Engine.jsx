🔴 PHASE 4: Storage Engine (REAL DATABASE CORE)

Now you build:

Disk structure:
Pages (4KB / 8KB)
→ Records stored inside pages
→ Write-ahead log (WAL)

You need DS:
B-tree (critical)
Buffer pool
LRU cache
File segmentation
Concepts:
memory vs disk tradeoff
caching
page eviction