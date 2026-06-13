const messages = await redis.xRange(
  'orders',
  '-',
  '+'
);

console.log(messages);