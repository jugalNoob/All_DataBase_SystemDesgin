NX — Simple Definition

NX means:

Create the Redis key only if it does NOT already exist.

Example:

await redis.set("lock:user", "1", "NX");
Key doesn't exist → ✅ Create it
Key already exists → ❌ Don't create/overwrite it
Easy to remember:

NX = Not eXists → create only if not exists.