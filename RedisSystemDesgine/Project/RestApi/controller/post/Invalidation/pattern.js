Use the normal JavaScript Promise:

await Promise.all([
  redisClient.del("users:all"),
  redisClient.del(`users:${id}`)
]);
Recommended pattern

For your Redis caching project, use a consistent key structure:

users:all
users:list
users:{userId}
users:page:1
users:page:2
users:country:india

Then your invalidation strategy becomes:

CREATE
  │
  └── DELETE affected list caches

UPDATE
  │
  ├── DELETE users:{id}
  └── DELETE affected list caches

DELETE
  │
  ├── DELETE users:{id}
  └── DELETE affected list caches

For large-scale pagination, don't manually DEL thousands of keys. That's where a versioned cache key / namespace version approach becomes much better.