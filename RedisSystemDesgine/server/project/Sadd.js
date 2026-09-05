Yes 👍 This is a good simple Redis Set project. SADD is useful when you want to store unique values.

Your code just needs async and await.

async function test() {

  const rand = Math.floor(Math.random() * 45);

  const result = await redis.sAdd("xxx", rand);

  if (result === 0) {
    return "duplicate";
  }

  console.log(rand);
}
How it works

Redis Set:

xxx
 ↓
{ 5, 10, 20, 30 }

Every time you generate a random number:

const rand = Math.floor(Math.random() * 45);

you try:

redis.sAdd("xxx", rand);

If the number is new:

SADD xxx 20
       ↓
20 wasn't there
       ↓
result = 1
       ↓
added ✅

If the number already exists:

SADD xxx 20
       ↓
20 already exists
       ↓
result = 0
       ↓
duplicate ❌
Why Set is useful

Unlike a Redis List:

List:
[10, 20, 20, 30]

a Redis Set automatically prevents duplicates:

Set:
{10, 20, 30}
Try these after your SADD
await redis.sMembers("xxx");

Get all unique numbers:

[10, 20, 30, 40]

Check whether a number exists:

await redis.sIsMember("xxx", 20);

Returns:

true

Get number of unique values:

await redis.sCard("xxx");

So your mini-project is essentially:

Generate random numbers and use Redis Set to guarantee uniqueness.