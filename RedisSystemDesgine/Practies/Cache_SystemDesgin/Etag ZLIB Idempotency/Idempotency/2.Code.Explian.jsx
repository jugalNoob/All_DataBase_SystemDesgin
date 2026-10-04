Your corrected important section

Replace your current Redis section with this structure:

const cacheKey = `idem:${idempotencyKey}`;

// 1. Try to claim this idempotency key
const claimed = await redis.set(
  cacheKey,
  JSON.stringify({
    status: "PROCESSING"
  }),
  {
    NX: true,
    EX: 60
  }
);

// 2. Someone else is already processing it
if (!claimed) {

  const existingState = await redis.get(cacheKey);

  if (existingState) {
    const state = JSON.parse(existingState);

    if (state.status === "PROCESSING") {
      return res.status(409).json({
        success: false,
        message: "Request is already being processed"
      });
    }

    if (state.status === "COMPLETED") {
      return res.status(201).json(state.response);
    }
  }
}

Then:

await session.startTransaction();

const existingUser = await User
  .findOne({ email })
  .session(session);

if (existingUser) {
  await session.abortTransaction();

  return res.status(409).json({
    success: false,
    message: "Email already registered"
  });
}

const [createdUser] = await User.create(
  [{
    name,
    email,
    password
  }],
  { session }
);

await session.commitTransaction();

Then create your response:

const responseData = {
  success: true,
  message: "Account created successfully",
  user: {
    _id: createdUser._id,
    name: createdUser.name,
    email: createdUser.email
  }
};

Then change Redis from PROCESSING → COMPLETED:

await redis.set(
  cacheKey,
  JSON.stringify({
    status: "COMPLETED",
    response: responseData
  }),
  {
    EX: 60
  }
);

Then:

return res.status(201).json(responseData);