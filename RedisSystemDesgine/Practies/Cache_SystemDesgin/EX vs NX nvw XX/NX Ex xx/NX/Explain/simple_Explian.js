Exactly. In Redis, NX means "only create if the key does NOT already exist."

await redis.set("user:1", "Jugal", "NX");
If key doesn't exist
user:1 ❌ doesn't exist
       ↓
NX allows SET
       ↓
user:1 = Jugal ✅
If key already exists
user:1 = Rahul
       ↓
NX says: "don't overwrite"
       ↓
SET is not performed ❌

So remember:

NX → key does NOT exist → create
     key already exists → don't create

XX → key DOES exist → update
     key doesn't exist → don't create

This is especially useful for distributed locks:

await redis.set("lock:payment", "server1", "NX", "EX", 10);

Only the server that successfully creates the key gets the lock.