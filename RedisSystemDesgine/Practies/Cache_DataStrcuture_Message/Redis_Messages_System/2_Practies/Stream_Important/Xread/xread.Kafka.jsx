Real-world Kafka-like pattern
let lastId = "0";

while (true) {
  const data = await redisClient.xRead(
    [{ key: "startstream", id: lastId }],
    { COUNT: 100 }
  );

  // process messages

  lastId = newestMessageId;
}

This works similarly to a Kafka consumer offset:

Redis Stream ID ≈ Kafka Offset
COUNT: 10 ≈ batch size of 10 messages
lastId ≈ committed offset position.