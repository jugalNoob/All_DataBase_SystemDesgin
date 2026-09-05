const key = "datakey";

const data = {
  name: "xxx",
  gender: "male",
  class: "10th"
};

await redis.publish(key, JSON.stringify(data));