Because EX 10 is a safety timeout, while DEL is the normal release.

Think of the lock like a bathroom door:

NX = only one person can lock the door.
EX 10 = if they disappear/crash, the door automatically unlocks after 10 seconds.
DEL = unlock the door immediately when they're finished.
Your code
const lock = await redis.set(
  lockKey,
  "1",
  "NX",
  "EX",
  10
);

Suppose MongoDB takes only 300ms:

0 ms     → Lock created
           ↓
100 ms   → MongoDB working
200 ms   → MongoDB working
300 ms   → MongoDB finished
           ↓
400 ms   → Cache created
           ↓
500 ms   → DEL lock

If you don't use DEL, the lock remains:

500ms → lock still exists
1 sec  → lock still exists
5 sec  → lock still exists
9 sec  → lock still exists
10 sec → lock finally expires

That means another request could be unnecessarily prevented from refreshing the cache for the remaining time.

Why not just wait for 10 seconds?

Because your actual work might finish very quickly.

For example:

Lock TTL = 10 seconds
MongoDB = 200 milliseconds

There is no reason to keep the lock for another:

9.8 seconds

So after successfully populating the cache:

await redis.del(lockKey);

means:

"I'm finished. Someone else can use this lock now."

Why keep EX if we already have DEL?

Because your application can crash.

Imagine:

Request 1
   ↓
Gets lock
   ↓
MongoDB
   ↓
💥 Server crashes

Your code never reaches:

await redis.del(lockKey);

Without EX:

lockKey
  ↓
stuck forever ❌

With:

"EX", 10

Redis automatically removes it:

0 sec  → lock
...
10 sec → automatically deleted

Then another request can acquire the lock.

So remember this
NX
 ↓
Only one request gets the lock


DEL
 ↓
Release lock immediately when successful


EX 10
 ↓
Emergency timeout if the owner crashes

That's why you normally want both DEL and EX.

One production-level improvement: a plain DEL(lockKey) can accidentally delete a lock that has expired and been acquired by another request. A robust distributed lock uses a unique lock token/value and deletes the key only if the token still belongs to the current request.