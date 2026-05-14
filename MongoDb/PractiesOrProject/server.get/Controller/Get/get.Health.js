app.get("/health", async (req, res) => {
  const state = mongoose.connection.readyState;

  res.json({
    status: state === 1 ? "UP" : "DOWN",
    poolSize: mongoose.connection.client?.options?.maxPoolSize,
  });
});
