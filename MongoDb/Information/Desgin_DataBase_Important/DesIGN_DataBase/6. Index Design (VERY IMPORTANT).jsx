6. Index Design (VERY IMPORTANT)

Indexes decide performance.

Example queries:
Get posts by user
Get feed by time
Get likes by post
Indexes:
posts: { userId: 1 }
posts: { createdAt: -1 }
likes: { postId: 1 }

👉 Without index = full collection scan (slow)
👉 With index = fast lookup