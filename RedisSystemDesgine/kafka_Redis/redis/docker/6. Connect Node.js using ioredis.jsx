6. Connect Node.js using ioredis
Install:
npm install ioredis dotenv
npm install -D typescript tsx @types/node


Create server/redis.ts:
import Redis from "ioredis";

const redisClient = new Redis.Cluster([
  {
    host: "127.0.0.1",
    port: 6379,
  },
  {
    host: "127.0.0.1",
    port: 6380,
  },
  {
    host: "127.0.0.1",
    port: 6381,
  },
]);

redisClient.on("ready", () => {
  console.log("Redis Cluster Connected");
});

redisClient.on("error", (err) => {
  console.log("Redis Error:", err.message);
});

export default redisClient;


Create server/index.ts:
import redisClient from "./redis";

async function main() {

  // Save data
  await redisClient.set("user:1", "Jugal");

  // Get data
  const user = await redisClient.get("user:1");

  console.log("User:", user);

  // Check cluster nodes
  const nodes = redisClient.nodes("master");

  console.log("Master nodes:", nodes.length);

  // Check health
  console.log(await redisClient.ping());

}

main().catch(console.error);


Run:
npx tsx server/index.ts