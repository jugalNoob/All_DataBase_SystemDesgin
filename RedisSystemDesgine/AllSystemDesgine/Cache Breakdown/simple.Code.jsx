let data = await redis.get("product:1")

if (!data) {

  const lock = await redis.set("lock:product:1", "1", "NX", "EX", 5)

  if (lock) {
    // Only one request enters here
    data = await mongo.findOne({ id: 1 })
    await redis.set("product:1", JSON.stringify(data), "EX", 60)
    await redis.del("lock:product:1")
  } else {
    // Other requests wait and retry
    await sleep(50)
    return getDataAgain()
  }
}




| Part | Meaning                               |
| ---- | ------------------------------------- |
| SET  | Set key in Redis                      |
| NX   | Only set if NOT exists (lock if free) |
| EX 5 | Expire in 5 seconds (auto release)    |
