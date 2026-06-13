2. Get Memory Used by a Specific Key
const memory = await redis.sendCommand([
  "MEMORY",
  "USAGE",
  "user:123"
]);

console.log(memory);

Output:

512

Meaning:

user:123 = 512 bytes

Use Case:

Find which keys consume the most memory.