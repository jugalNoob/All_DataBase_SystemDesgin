Good interview-level question.

Yes, you can store object data using normal SET and GET.

Example:

await redis.set(
  "user:101",
  JSON.stringify({
    name: "Jugal",
    age: 25,
    city: "Jammu"
  })
);

Then:

const data = JSON.parse(await redis.get("user:101"));

So the question becomes:

Why Use Redis Hash Instead of SET/GET JSON?

Because Hash is optimized for object-like field storage.

Difference



| SET/GET JSON            | HASH                       |
| ----------------------- | -------------------------- |
| Stores full string      | Stores fields separately   |
| Must parse/stringify    | Direct field access        |
| Full object rewrite     | Partial update             |
| More serialization cost | Faster updates             |
| Good for simple cache   | Good for profiles/sessions |




Real Problem With SET/GET

Suppose object:

{
  "name": "Jugal",
  "age": 25,
  "city": "Jammu"
}

Stored using:

SET user:101 "{...json...}"

Now only age changes.

With SET/GET

You must:

1. GET full JSON
2. Parse JSON
3. Modify age
4. Stringify again
5. SET full JSON again

Example:

const user = JSON.parse(await redis.get("user:101"));

user.age = 26;

await redis.set("user:101", JSON.stringify(user));

Heavy operation.


With HASH

Only update one field:

HSET user:101 age 26

Done.

No parse/stringify.

Very fast.


Internal Efficiency

Redis Hash internally optimized using:

Listpack
Hashtable

Memory efficient for small objects.

Real Production Example
Login Dashboard

Suppose dashboard updates:

lastSeen
onlineStatus
notificationCount

every second.

Using JSON:

Full object rewritten repeatedly

Bad performance.

Using Hash:

HSET user:101 lastSeen 171234567

Only one field updates.

Very efficient.

Field-Level Access
HASH

Get only email:

HGET user:101 email
JSON String

Need:

GET full object
Parse
Extract email

More CPU work.

Real Company Usage

| Use Case           | Why Hash         |
| ------------------ | ---------------- |
| Sessions           | Partial updates  |
| User metadata      | Fast fields      |
| Online status      | Lightweight      |
| Dashboard counters | Fast increments  |
| Gaming stats       | Frequent updates |



When SET/GET Better

Use normal string when:

✅ Small simple cache
✅ Full object always needed
✅ Rare updates
✅ API response caching

Example:

SET homepage_cache "{huge response}"

Good use case.

When HASH Better

Use Hash when:

✅ Frequently changing fields
✅ Partial updates needed
✅ Field access needed
✅ Real-time systems
✅ Sessions/dashboard/profile

Company-Level Architecture Example
User Dashboard
      ↓
Redis Hash
      ↓
lastSeen updated every request
notificationCount updated live
online status updated instantly

Hash is ideal here.

Interview Answer (Short Version)
Q: Why use Redis Hash instead of SET/GET JSON?

Answer:

Because Redis Hash allows:

Field-level access
Partial updates
Better memory optimization
Faster operations
No repeated JSON parsing/stringifying

while SET/GET stores the entire object as one string.