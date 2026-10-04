const idempotencyKey = req.headers["idempotency-key"];

if (!idempotencyKey) {
  return res.status(400).json({
    message: "Idempotency-Key header required"
  });
}

const cacheKey = `idem:${idempotencyKey}`;

// Check Redis
const cachedResponse = await redis.get(cacheKey);

if (cachedResponse) {
  return res.json(JSON.parse(cachedResponse));
}

// Business Logic
const data = {
  orderId: Date.now(),
  status: "success"
};

// Save for 60 seconds
await redis.setEx(
  cacheKey,
  60,
  JSON.stringify(data)
);

return res.json(data);