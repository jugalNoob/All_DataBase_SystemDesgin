Even better: BRPOP

If you want your worker to wait for new messages instead of stopping when the queue is empty, use BRPOP (blocking pop).

while (true) {
  const result = await redisClient.brPop("blockuser", 0);

  const data = JSON.parse(result.element);

  console.log(data);
}

With BRPOP:

No polling.
No infinite loop wasting CPU.
The worker sleeps until a new message is pushed.
This is the preferred approach for a simple Redis queue consumer.