1. TTL — Time To Live

TTL means:

"Keep this key for X seconds, then automatically delete it."

Node.js
import Redis from "ioredis";

const redis = new Redis("redis://localhost:6379");

async function test() {

  await redis.set(
    "user:101",
    JSON.stringify({
      name: "Jugal",
      age: 25
    }),
    "EX",
    60
  );

  console.log("User cached");

  const ttl = await redis.ttl("user:101");

  console.log("TTL:", ttl);
}

test();

Here:

"EX", 60

means:

60 seconds
   ↓
key exists
   ↓
60 seconds finished
   ↓
key automatically expires

Check:

console.log(await redis.get("user:101"));

After 60 seconds:

null
2. Check TTL

You can use:

const ttl = await redis.ttl("user:101");

console.log(ttl);

You might see:

59
58
57
...
2
1
-2

Important:

-1 = key exists but has NO expiration

-2 = key does not exist
3. TTL is perfect for OTP

Example:

const otp = "123456";

await redis.set(
  "otp:user101",
  otp,
  "EX",
  300
);

Now:

otp:user101
      |
      ↓
   300 sec
      |
      ↓
   deleted

This is much better than manually deleting OTPs.