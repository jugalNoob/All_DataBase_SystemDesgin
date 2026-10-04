CACHE MISS
    ↓
acquireLock(key)
    ↓
Redis:
SET lock:key 1 NX EX 10
    ↓
       ┌───────────────┐
       │               │
      OK              null
       │               │
       ▼               ▼
   Got lock        Lock exists
       │               │
       ▼               ▼
   MongoDB          sleep(100)
       │               │
       ▼               ▼
   Set cache       getCache()
       │               │
       ▼          ┌────┴────┐
 release lock     │         │
       │         HIT       MISS
       │          │          │
       │          ▼          ▼
       │        return    retry/503
       │
       ▼
    return