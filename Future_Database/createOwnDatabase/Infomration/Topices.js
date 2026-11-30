Do not implement every model immediately. Build in this order:
1. Key-value storage with persistent disk files.
2. RAM cache with LRU eviction.
3. WAL and crash recovery.
4. Hash and B+ tree indexes.
5. Document collections and table schemas.
6. Transactions, snapshots, and compaction.
7. Time-series support and query optimization.
This is a substantial project. A working prototype is achi


4. Other important storage structures to add
These structures are used inside database engines to organize, find, and recover data.

Append-only log
Every write is appended to a file. This is the foundation of our first HotStoreDB version.

B-tree / B+ tree
Maintains sorted keys and supports efficient lookups and range queries. Useful for disk-based indexes.

Hash index
Maps a key to a record location. A hash map is a good starting point for exact-key lookups.

LSM tree
Buffers writes in memory and periodically merges sorted files on disk. Used in engines such as RocksDB.

Write-ahead log (WAL)
Records changes before applying them to the main data structures, helping the engine recover after crashes.

Snapshots and compaction
Snapshots save a known database state. Compaction removes obsolete versions and reclaims disk space.