
let se=server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

console.log('jugal')


process.on("SIGINT", async () => {
  server.close(async () => {
    try {
      await Promise.all([
        mongoose.disconnect(),
        pool.end()
      ]);

      console.log("Databases disconnected");
      process.exit(0);

    } catch (error) {
      console.error(error);
      process.exit(1);
    }
  });
});


