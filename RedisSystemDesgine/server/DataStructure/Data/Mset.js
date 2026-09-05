let redis;

function test(){
await redis.mSet({
  name: "jugal",
  age: "45"
});
await redis.mGet(["name", "age"]);

SET
  ↓
one key → one value

MSET
  ↓
many keys → many values

GET
  ↓
one key → one value

MGET
  ↓
many keys → many values
}