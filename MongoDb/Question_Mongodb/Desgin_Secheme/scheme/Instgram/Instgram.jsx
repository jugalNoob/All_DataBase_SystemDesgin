Perfect! Let’s design a MongoDB schema showing normalized vs denormalized for a social media app (like Instagram). I’ll keep it simple and clear. 😄

1️⃣ Normalized Part: Users & Followers (Reference Scheme)

Why normalized?

Followers change often.
Data consistency is important (no duplicate user info).

Collections:

Users

{
  "_id": 1,
  "username": "alice",
  "email": "alice@example.com"
}


Followers

{
  "_id": 1,
  "user_id": 1,       // Alice
  "follower_id": 2    // Bob follows Alice
}
{
  "_id": 2,
  "user_id": 1,
  "follower_id": 3    // Charlie follows Alice
}


Diagram (Reference Scheme):

Users
 ├─ _id
 └─ username, email

Followers
 ├─ _id
 ├─ user_id  ---> Users._id
 └─ follower_id ---> Users._id


✅ Pros: Clean, easy to update followers.
❌ Need joins ($lookup) to get follower info.

2️⃣ Denormalized Part: User Posts + Likes + Comments (Embedded Scheme)

Why denormalized?

Most reads: fetch user posts with likes & comments.
Fast feed queries.

Collection: Posts

{
  "_id": 101,
  "user_id": 1,       // Alice
  "caption": "My first post!",
  "likes": [
    { "user_id": 2 }, // Bob liked
    { "user_id": 3 }  // Charlie liked
  ],
  "comments": [
    { "user_id": 2, "text": "Nice post!" },
    { "user_id": 3, "text": "Amazing!" }
  ],
  "created_at": "2026-03-29T08:00:00Z"
}


Diagram (Embedded Scheme):

Posts
 ├─ _id
 ├─ user_id ---> Users._id
 ├─ caption
 ├─ likes (embedded array)
 │    ├─ user_id
 └─ comments (embedded array)
      ├─ user_id
      └─ text


✅ Pros: Fetch post + likes + comments in one query.
❌ Updates are harder if you want to change something repeated.

3️⃣ How it works together
User info & followers → Normalized (Refs)
User posts + likes + comments → Denormalized (Embedded)

Flow Example:

Alice makes a post → stored in Posts collection (embedded likes/comments)
Bob follows Alice → stored in Followers collection (reference)
Fetch Alice feed → one query to Posts collection (fast read)

💡 Key takeaway:

Normalization → dynamic & frequently changing data (followers, user info)
Denormalization → read-heavy & mostly static data (posts + likes + comments) 