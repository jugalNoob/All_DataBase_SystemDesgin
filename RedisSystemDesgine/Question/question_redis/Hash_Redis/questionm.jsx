Common Interview Question
Q: Why use Redis Hash for user profile?

Answer:

Because:

Field-level access
Partial updates
Memory optimization
Fast reads/writes
Better than storing large JSON strings
Internal Redis Storage

Internally Redis Hash may use:

Listpack (small hashes)
Hash table (large hashes)

Redis automatically optimizes memory.

High Throughput Example

Suppose:

10 million users

Profile requests per second:

100k reads/sec

Redis Hash can handle this efficiently because:

RAM-based
O(1) field lookup

| Feature     | Redis Hash     | MongoDB           |
| ----------- | -------------- | ----------------- |
| Speed       | Extremely fast | Slower            |
| Persistence | Limited        | Strong            |
| Querying    | Simple         | Advanced          |
| Best Use    | Cache/session  | Permanent storage |




Best Practice
Use Redis Hash For

✅ Cached profiles
✅ Sessions
✅ Real-time status
✅ Counters
✅ Fast metadata

Avoid For

❌ Huge documents
❌ Complex searching
❌ Permanent primary storage