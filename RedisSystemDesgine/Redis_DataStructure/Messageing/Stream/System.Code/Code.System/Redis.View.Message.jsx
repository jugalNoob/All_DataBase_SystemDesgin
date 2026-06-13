2. View Stream Data (Debug/Admin)

This is NOT a consumer.

const messages = await redis.xRange(
  'orders',
  '-',
  '+'
);

console.log(messages);

Meaning:

Show all messages stored in stream

Architecture:

Orders Stream
     ^
     |
   XRANGE

Developer/Admin

Similar to:

console.log(array);