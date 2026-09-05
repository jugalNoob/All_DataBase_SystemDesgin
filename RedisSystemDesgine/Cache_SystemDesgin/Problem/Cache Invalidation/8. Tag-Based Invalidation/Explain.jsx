8. Tag-Based Invalidation

Group related cache entries under a tag.

students:page1
students:page2
students:page3

When students change:

Delete all "students:*"

Example:

await redis.del(
  "students:page1",
  "students:page2",
  "students:page3"
);