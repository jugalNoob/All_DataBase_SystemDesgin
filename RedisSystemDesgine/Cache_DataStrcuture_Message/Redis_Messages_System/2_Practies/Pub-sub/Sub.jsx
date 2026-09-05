await redis.subscribe("datakey", (message) => {
  const data = JSON.parse(message);

  console.log("Received:", data);
});