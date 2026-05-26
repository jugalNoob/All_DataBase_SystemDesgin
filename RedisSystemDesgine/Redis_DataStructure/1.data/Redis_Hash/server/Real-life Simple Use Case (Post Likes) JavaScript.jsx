Real-life Simple Use Case (Post Likes)
JavaScript

// When user likes a post
async function likePost(postId, userId) {
    const key = `post:${postId}`;
    
    await client.hIncrBy(key, 'likes', 1);           // increase likes
    await client.hSet(key, `liked_by_${userId}`, '1'); // track who liked
}

// Get post stats
async function getPostStats(postId) {
    const data = await client.hGetAll(`post:${postId}`);
    return {
        likes: parseInt(data.likes || 0),
        views: parseInt(data.views || 0)
    };
}