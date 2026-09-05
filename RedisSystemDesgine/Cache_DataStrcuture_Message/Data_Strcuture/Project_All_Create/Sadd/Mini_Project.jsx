Here's a simple backend mini-project using Redis SADD that is common in real applications.

Mini Project: Post Like System

Suppose users can like a post.

Requirement
One user can like a post only once.
Prevent duplicate likes.
Show total likes.
Check if a user liked the post.

This is exactly what Redis Set is designed for.

Redis Structure
post:101:likes

user1
user2
user3

Redis Set automatically prevents duplicates.

Like a Post
import express from "express";
import { createClient } from "redis";

const app = express();

const redis = createClient();

await redis.connect();

app.post("/like/:postId/:userId", async (req, res) => {

    const { postId, userId } = req.params;

    await redis.sAdd(
        `post:${postId}:likes`,
        userId
    );

    res.send("Post Liked");
});

app.listen(3000);
Example

Request:

POST /like/101/user1
POST /like/101/user2
POST /like/101/user1

Redis:

post:101:likes

user1
user2

Notice:

user1

was added twice but stored only once.

Get Total Likes
app.get("/likes/count/:postId", async (req, res) => {

    const totalLikes = await redis.sCard(
        `post:${req.params.postId}:likes`
    );

    res.json({
        likes: totalLikes
    });

});

Output:

{
  "likes": 2
}
Check User Liked or Not
app.get("/likes/check/:postId/:userId", async (req, res) => {

    const liked = await redis.sIsMember(
        `post:${req.params.postId}:likes`,
        req.params.userId
    );

    res.json({
        liked: Boolean(liked)
    });

});

Output:

{
  "liked": true
}
Unlike a Post
app.delete("/like/:postId/:userId", async (req, res) => {

    await redis.sRem(
        `post:${req.params.postId}:likes`,
        req.params.userId
    );

    res.send("Like Removed");
});
Real-Life Flow
User clicks ❤️
      │
      ▼
Node.js API
      │
      ▼
Redis SADD
      │
      ▼
post:101:likes

user1
user2
user3

Count Likes:

SCARD(post:101:likes)

Check Like:

SISMEMBER(post:101:likes, user1)

Remove Like:

SREM(post:101:likes, user1)
Why Companies Use Sets Here

Without Redis Set:

likes = [
  "user1",
  "user2",
  "user1"
];

You must manually check duplicates.

With Redis Set:

user1
user2

Duplicates are impossible.

Interview Answer

If asked:

"Give a real use case of Redis SADD."

Answer:

Social Media Like System

SADD  -> Like Post
SCARD -> Count Likes
SISMEMBER -> Check User Liked
SREM -> Unlike Post

Redis Set is perfect because each user can like only once.

This is one of the most common and practical Redis Set use cases in backend development.