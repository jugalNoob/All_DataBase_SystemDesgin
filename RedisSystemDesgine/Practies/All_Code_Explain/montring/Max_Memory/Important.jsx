Get Max Memory
const memoryInfo = await redis.info("memory");


const memory = {};


for (const line of memoryInfo.split("\r\n")) {
  if (!line || line.startsWith("#")) continue;


  const [key, value] = line.split(":");


  if (key && value !== undefined) {
    memory[key] = value;
  }
}


console.log("Max Memory:", memory.maxmemory);
console.log("Max Memory Human:", memory.maxmemory_human);

Example output:

Max Memory: 1073741824
Max Memory Human: 1G

So Redis has a 1 GB maximum memory limit.

Better: directly with CONFIG GET

You can also ask Redis directly:

const result = await redis.config("GET", "maxmemory");


console.log(result);

Output:

[ 'maxmemory', '1073741824' ]

Convert it to MB:

const result = await redis.config("GET", "maxmemory");


const maxMemoryBytes = Number(result[1]);


const maxMemoryMB = maxMemoryBytes / 1024 / 1024;


console.log("Max Memory:", maxMemoryMB.toFixed(2), "MB");
Important

If you get:

Max Memory: 0

that means no explicit Redis maxmemory limit is configured. Redis can then use memory subject to the operating system/container's available memory.

For your monitoring API, I'd recommend returning both:

{
  usedMemory: "18.42M",
  maxMemory: "1G",
  keys: 15243
}

Then you can calculate memory utilization %:

const usagePercent =
  (usedMemoryBytes / maxMemoryBytes) * 100;

For example:

Redis Memory Usage: 18.42%