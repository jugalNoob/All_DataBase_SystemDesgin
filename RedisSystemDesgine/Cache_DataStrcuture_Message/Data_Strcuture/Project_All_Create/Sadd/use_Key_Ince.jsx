const id = await redis.incr("user:id");

const user = {
    id,
    name: "Jugal",
    city: "Delhi"
};

await redis.setEx(
    `user:${id}`,
    50,
    JSON.stringify(user)
);

const value = await redis.get(`user:${id}`);

console.log(JSON.parse(value));




Can you use the INCR number as the Redis key?

Yes. It's perfectly valid.

For example:

INCR user:id

returns

1

Then you can store:

SETEX 1 50 "{...}"

However, in real applications it's more common to use descriptive keys such as:

user:1
user:2
user:3

instead of just 1, 2, 3, because namespaced keys are easier to manage, debug, and avoid collisions with other data stored in Redis.