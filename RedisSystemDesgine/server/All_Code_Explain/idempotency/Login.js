async function test(req, res) {
  const { name, email } = req.body;

  const idempotencyKey = req.headers["idempotency-key"];

  if (!idempotencyKey) {
    return res.status(400).json({
      message: "Idempotency-Key is required"
    });
  }

  const key = `idempotency:${idempotencyKey}`;

  // Try to reserve this request
  const result = await redis.set(
    key,
    JSON.stringify({
      status: "processing"
    }),
    {
      NX: true,
      EX: 10
    }
  );

  // Key already exists
  if (result === null) {
    const value = await redis.get(key);

    if (!value) {
      return res.status(409).json({
        message: "Request is being processed"
      });
    }

    const data = JSON.parse(value);

    if (data.status === "complete") {
      return res.status(data.httpStatus).json(data.response);
    }

    return res.status(409).json({
      message: "Request is already being processed"
    });
  }

  // First request → create the record
  const post = await student.create({
    name,
    email
  });

  // Store completed response
  await redis.set(
    key,
    JSON.stringify({
      status: "complete",
      httpStatus: 201,
      response: post
    }),
    {
      EX: 10
    }
  );

  return res.status(201).json(post);
}