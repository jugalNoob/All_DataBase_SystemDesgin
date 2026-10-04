So your question:

"Why not directly get cache because first user 
already creates cache?"

Because when User 2 tries to get the cache,
 User 1 may still be creating it.

The sequence is:

User 1 gets lock
       ↓
MongoDB takes time
       ↓
Redis cache is NOT ready yet
       ↓
User 2 must wait/check again
       ↓
Redis cache becomes ready
       ↓
User 2 gets it

The sleep() is basically giving User 1 some time to finish the MongoDB → Redis operation. In production, you'd generally use a retry loop with a timeout rather than assuming 100ms is always enough.



A better pattern is to retry/check the cache several times:

for (let i = 0; i < 10; i++) {

  await sleep(100);

  const data = await redis.get(cacheKey);

  if (data) {
    return res.json(JSON.parse(data));
  }
}

Now User 2 does:

100ms → check ❌
200ms → check ❌
300ms → check ✅
             ↓
        return Redis data
