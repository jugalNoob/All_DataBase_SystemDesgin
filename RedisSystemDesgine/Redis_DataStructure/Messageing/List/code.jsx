API Server
    |
    | RPUSH
    v

+----------------+
| Redis List     |
| emailQueue     |
+----------------+

    |
    | LPOP
    v

Email Worker


::: ---------------- ::::::::::::::

Most Common Queue Pattern

Producer:

await redis.rPush('emailQueue', JSON.stringify({
  email: 'user@gmail.com'
}));

Worker:

const job = await redis.lPop('emailQueue');

if (job) {
  const data = JSON.parse(job);

  console.log('Sending email to:', data.email);
}