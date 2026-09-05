Redis + MongoDB example

Suppose your goal is:

User creates account → prevent duplicate 
requests → save to MongoDB.

You could do:

const key = `user:${email}`;

const result = await redis.set(
  key,
  "processing",
  "NX",
  "EX",
  60
);

Now Redis checks:

Does user:jugal@gmail.com exist?
First request
Redis key doesn't exist
        ↓
NX allows SET
        ↓
Redis:
user:jugal@gmail.com = processing
TTL = 60 seconds

Then:

await Student.create({
  name,
  email
});

MongoDB saves the user.

Then you could update the Redis cache:

await redis.set(
  key,
  JSON.stringify(user),
  "EX",
  300
);
Why use NX then?

Imagine the user clicks:

Create Account

10 times very quickly.

Without protection:

Request 1 → MongoDB
Request 2 → MongoDB
Request 3 → MongoDB
Request 4 → MongoDB
...

You could create duplicate records or perform the same expensive operation multiple times.

With NX:

Request 1
   ↓
Redis NX
   ↓
NO key
   ↓
CREATE key
   ↓
Continue


Request 2
   ↓
Redis NX
   ↓
Key already exists
   ↓
STOP

So Redis acts like a gate.

              Redis NX
                 │
        ┌────────┴────────┐
        │                 │
    First request     Duplicate request
        │                 │
        ↓                 ↓
     Allowed            Blocked
        │
        ↓
    MongoDB
Now NX + EX becomes very useful

Look at:

await redis.set(
  `user:${email}`,
  "processing",
  "NX",
  "EX",
  60
);

Read this in English:

Create this Redis key only if it doesn't exist, and automatically delete it after 60 seconds.

Why the EX 60?

Because imagine:

Request 1
   ↓
Redis NX
   ↓
Key created
   ↓
Application crashes 💥

If there was no expiration, the key could remain forever:

user:jugal@gmail.com = processing

Then future requests would always be blocked.

With:

EX 60

Redis automatically removes it:

0 sec → key exists
30 sec → key exists
59 sec → key exists
60 sec → key deleted

Then a new request can try again.