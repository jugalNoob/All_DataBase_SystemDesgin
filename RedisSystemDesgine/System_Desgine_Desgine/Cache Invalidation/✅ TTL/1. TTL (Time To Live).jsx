1. TTL (Time To Live)

Most common and simplest method.

How it works
Redis SET
     │
     ▼
Expire after 60 seconds

Example:

await redis.set(
  "product:101",
  JSON.stringify(product),
  "EX",
  60
);

After 60 seconds:

Redis automatically deletes key


:-:

Flow


Read Product
      │
      ▼
Redis HIT

60 sec later

Redis EXPIRE
      │
      ▼
Next Request
      │
      ▼
MongoDB
      │
      ▼
Redis SET

:-: ------------------: -: 



Advantages

Simple.

No extra code.

Problems

Data can become stale.

Example:

Price changed after 5 sec

TTL = 1 hour

Users may see old price for 55 minutes.





Use Cases

✅ News

✅ Trending Posts

✅ Home Feed

✅ Analytics


