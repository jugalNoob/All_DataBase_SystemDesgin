5. EX + XX

You can also combine EX and XX.

await redis.set(
  "user:1",
  "NewValue",
  "EX", 60,
  "XX"
);

Meaning:

Update the key only if it already 
exists, and give it a 60-second expiration.

If:

user:1 exists

then:

user:1 = NewValue
TTL = 60

If it doesn't exist:

❌ Nothing is created