// Add message to stream
await client.xAdd('mystream', '*', { user: 'Alice', action: 'login' });

// --- >> Producer 

let readmessage await redis.xAdd(
  'orders',
  '*',
  { user: 'Alice', action: 'login' }
  
);



const messages = await redis.xRange(
  'orders',
  '-',
  '+'
);

console.log(messages);