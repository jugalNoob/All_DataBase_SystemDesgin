6. Event-Based Invalidation

When data changes, publish an event so all servers clear their caches.

await redisPub.publish(
    "invalidate",
    "students"
);

Subscriber:

await redisSub.subscribe("invalidate", async (key) => {
    await redis.del(key);
    l1Cache.delete(key);
});

Useful in microservices or multiple Node.js servers.

Server A
     │
Publish
     │
Redis Pub/Sub
     │
 ┌───┴────┐
 ▼        ▼
Server B  Server C
Delete    Delete
Cache     Cache