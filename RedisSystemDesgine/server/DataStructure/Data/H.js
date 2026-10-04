let redis;

redisClient.hSet("n", "user", JSON.stringify(obj))

if you want the whole object as one Hash value.


function test(){

let object={
  name:'jugal',
}

await redis.hGet("user:1", "name");      // "Jugal"

await redis.hGetAll("user:1");           // { name: "Jugal", age: "26", city: "Jammu" }

await redis.hLen("user:1");              // 3

await redis.hDel("user:1", "name");      // deletes "name"

await redis.hKeys("user:1");             // ["age", "city"]

await redis.hVals("user:1");             // ["26", "Jammu"]

await redis.hExists("user:1", "age");    // true

}