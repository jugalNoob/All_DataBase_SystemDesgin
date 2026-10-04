const checksub = async () => {
  await redisSub.subscribe("xxx", (message) => {
    const main = JSON.parse(message);

    console.log("Received:", main);
    console.log("Name:", main.name);
    console.log("Age:", main.age);
    console.log("Roll:", main.roll);
  });
};

const test = async () => {
  const obj = {
    name: "jugal",
    age: 45,
    roll: 20
  };

  const result = await redisPub.publish(
    "xxx",
    JSON.stringify(obj)
  );

  console.log("Subscribers received:", result);
};

const start = async () => {
  await connectRedis();

  // 1. Start subscriber first
  await checksub();

  // 2. Then publish
  await test();
};

start();


