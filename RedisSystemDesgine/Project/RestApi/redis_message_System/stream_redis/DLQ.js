await redis.xadd(
  "user-stream-dlq",
  "*",
  "originalId",
  id,
  "reason",
  "max-retry",
  "name",
  data.name,
  "email",
  data.email
);