🚀 Pro Tip (Advanced)

Combine all:

res.set("Cache-Control", "public, max-age=60");
await redis.set("api:data", JSON.stringify(data), "EX", 60);


👉 This gives:

Fast browser response
Fast server response
Reduced DB load