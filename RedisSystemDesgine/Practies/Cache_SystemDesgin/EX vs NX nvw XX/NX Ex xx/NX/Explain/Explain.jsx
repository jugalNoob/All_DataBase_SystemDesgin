It means:

The Redis key that you just stored 
will expire 60 seconds later.

And then NX allows that 
same key to be created again after
 it has expired.


Exactly. 👍

This:

const result = await redis.set(
  key,
  "processing",
  "NX",
  "EX",
  60
);

means:

Store this key in Redis only if it doesn't already exist, and automatically expire/delete that key after 60 seconds.

First request

Suppose:

key = "user:jugal@gmail.com"

Redis currently has no key:

user:jugal@gmail.com ❌

You run:

redis.set(key, "processing", "NX", "EX", 60)

Redis creates:

user:jugal@gmail.com → processing
TTL → 60 seconds

Result:

"OK"
Same user/key again after 10 seconds

The key still exists:

user:jugal@gmail.com → processing
TTL → 50 seconds

Because you used NX:

NX → key already exists
     ↓
     DON'T create/update

Result:

null

So you can prevent the second request from going to your database.

After 60 seconds

Redis automatically removes the key:

user:jugal@gmail.com → ❌ deleted

Now if the user sends the same key again:

redis.set(key, "processing", "NX", "EX", 60)

Redis sees:

key exists? → NO

So:

NX → allowed
EX 60 → new 60-second timer starts

Result:

"OK"
Timeline
0 sec
User request
    ↓
Redis SET NX EX 60
    ↓
✅ OK
    ↓
key exists

10 sec
Same key
    ↓
❌ null
    ↓
Don't process again

30 sec
Same key
    ↓
❌ null

60 sec
    ↓
Redis automatically deletes key

65 sec
Same key
    ↓
✅ OK
    ↓
New 60-second expiration starts

So your understanding is correct:

EX 60 does not mean "store the user again after 60 seconds."

It means:

The Redis key that you just stored will expire 60 seconds later.

And then NX allows that same key to be created again after it has expired.