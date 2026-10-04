const { createClient } = require("redis");

async function main() {
  const client = createClient();

  await client.connect();

  // MSET → store multiple values
  await client.mSet({
    name: "Jugal",
    age: "22",
    city: "Jammu"
  });

  // MGET → get multiple values
  const result = await client.mGet([
    "name",
    "age",
    "city"
  ]);

  console.log(result);

  await client.quit();
}

main();


Q what is menaing of this ?

MSET VS MGET


MSET vs MGET in Redis

M means Multiple.

1. MSET → Set multiple values

Instead of doing:

await redis.set("name", "Jugal");
await redis.set("age", "25");
await redis.set("country", "India");

You can do:

await redis.mSet({
  name: "Jugal",
  age: "25",
  country: "India"
});

Redis stores:

name     → Jugal
age      → 25
country  → India
2. MGET → Get multiple values

Instead of:

await redis.get("name");
await redis.get("age");
await redis.get("country");

Use:

const data = await redis.mGet([
  "name",
  "age",
  "country"
]);

console.log(data);

Result:

[
  "Jugal",
  "25",
  "India"
]
Simple difference

| Command | Meaning      | Work      |
| ------- | ------------ | --------- |
| `SET`   | Set one      | 1 key     |
| `GET`   | Get one      | 1 key     |
| `MSET`  | Set multiple | Many keys |
| `MGET`  | Get multiple | Many keys |


Easy memory trick 🧠
MSET → Multiple SET
MGET → Multiple GET

Important: MSET is for setting multiple String
 keys/values. It doesn't set multiple Redis
  Hash fields or Lists.