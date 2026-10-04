Simple rule:
👉 One value → SET/GET
👉 Object with multiple fields → HSET/HGET



The main difference is how you structure the data.

1. SET / GET → one key = one value
await redis.set("name", "Jugal");

const name = await redis.get("name");

Redis:

name → "Jugal"

Good when you have a single value.

Example:

token → abc123
OTP   → 4582
2. HSET / HGET → one key = multiple fields
await redis.hSet("user:1", {
  name: "Jugal",
  age: "25",
  country: "India"
});

Redis:

user:1
 ├── name    → Jugal
 ├── age     → 25
 └── country → India

Get one field:

const name = await redis.hGet("user:1", "name");

Get everything:

const user = await redis.hGetAll("user:1");

| `SET/GET`                      | `HSET/HGET`                       |
| ------------------------------ | --------------------------------- |
| Stores one value               | Stores multiple fields            |
| Simple key → value             | Key → fields → values             |
| `"name" → "Jugal"`             | `"user:1" → name, age, country`   |
| Good for OTP/token/cache value | Good for user/profile/object data |



Easy example

If you have:

const user = {
  name: "Jugal",
  age: 25,
  country: "India"
};

You could use separate SET commands:

await redis.set("user:1:name", "Jugal");
await redis.set("user:1:age", "25");
await redis.set("user:1:country", "India");

But Hash is cleaner:

await redis.hSet("user:1", {
  name: "Jugal",
  age: "25",
  country: "India"
});

Think of it like this:

SET
name ─────────→ Jugal


HSET
user:1
   ├─ name ───→ Jugal
   ├─ age ────→ 25
   └─ country → India

Simple rule:
👉 One value → SET/GET
👉 Object with multiple fields → HSET/HGET