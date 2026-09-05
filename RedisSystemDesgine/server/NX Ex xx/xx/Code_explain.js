3. XX = Only if key DOES exist

XX is the opposite of NX.

It means:

Set the value only if the key already exists.

Example:

await redis.set(
  "user:1",
  "Jugal",
  "XX"
);

If:

user:1 exists

then:

user:1 = Jugal ✅

But if:

user:1 doesn't exist

then Redis doesn't create it.