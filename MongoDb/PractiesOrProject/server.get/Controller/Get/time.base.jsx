export const getPosts = async (req, res) => {

  const limit = Number(req.query.limit) || 10;
  const before = req.query.before;

  const query = {};

  if (before) {
    query.createdAt = { $lt: new Date(before) };
  }

  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .limit(limit + 1);

  let hasMore = false;

  if (posts.length > limit) {
    hasMore = true;
    posts.pop();
  }

  const nextCursor =
    posts.length ? posts[posts.length - 1].createdAt : null;

  res.json({
    limit,
    hasMore,
    nextCursor,
    data: posts
  });
};
