
Think of MongoDB storage as:

Client
 ↓
Query Engine
 ↓
WiredTiger
 ├─ Cache
 ├─ B+ Trees
 ├─ Journal (WAL)
 ├─ Compression
 └─ Checkpoints
 ↓
.wt Files
 ↓
Disk

For interviews, the most important storage-engine concepts are:

1. WiredTiger Cache
2. BSON Storage
3. B+ Tree Indexes
4. Journal (WAL)
5. Checkpoints
6. Compression
7. Working Set vs RAM
8. Collection Scan vs Index Scan
9. Disk I/O Bottlenecks
10. Memory Optimization

Once you're comfortable with these, the next advanced step is learning how WiredTiger pages are structured internally, page splits/merges, and how B+ Tree nodes are stored on disk, which moves you closer to database-engineering territory.