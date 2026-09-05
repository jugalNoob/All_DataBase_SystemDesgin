let data = await redis.get("products");

if (data) {
    return JSON.parse(data);
}

// Acquire lock
const lock = await redis.set(
    "lock:products",
    "1",
    "NX",
    "EX",
    10
);

if (lock) {

    const products = await Product.find();

    await redis.set(
        "products",
        JSON.stringify(products),
        "EX",
        60
    );

    await redis.del("lock:products");

    return products;

}

// Wait until another request populates cache
await sleep(100);

return JSON.parse(await redis.get("products"));