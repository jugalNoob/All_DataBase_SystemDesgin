Selective cache invalidation

Only flush what’s needed instead of everything

const cacheKey = "students:list";


// Save user
await Register.create(newUser);

// Increment version (ETag)
const version = await redis.incr("students:version");

// Invalidate caches
await Promise.all([
  redis.del(cacheKey),
  l1Cache.delete(cacheKey)
]);

// Return new ETag
const etag = `"v${version}"`;

return res.status(200).set("ETag", etag).json({
  success: true,
  message: "Form submitted successfully",
  shortId,
  etag
});


