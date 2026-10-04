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