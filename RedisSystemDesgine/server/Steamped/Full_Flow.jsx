Timeline
0ms
User 1
 ↓
cache MISS
 ↓
gets lock
 ↓
MongoDB ⏳


50ms
User 2
 ↓
cache MISS
 ↓
lock exists ❌
 ↓
sleep 100ms


150ms
User 2
 ↓
check Redis

If MongoDB finished at 120ms:

User 1
 ↓
MongoDB ✅
 ↓
Redis cache ✅
 ↓
DEL lock

Then at 150ms:

User 2
 ↓
Redis cache ✅
 ↓
return data

So yes, sleep(100) gives User 1 time to finish the MongoDB → Redis operation.

One important detail: 100ms is only an example. MongoDB might take longer than 100ms, so production code usually checks repeatedly with a maximum timeout, rather than assuming the data will always be ready after exactly 100ms.