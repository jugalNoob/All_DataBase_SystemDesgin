Perfect! Let’s design a Twitter-like MongoDB schema showing where normalization (references) and denormalization (embedded) are used. I’ll keep it simple and practical. 😄

1️⃣ Normalized Part: Users & Followers (Reference Scheme)

Why normalized?

Users and followers change frequently.
Data consistency is important (avoid duplicates).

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


✅ Pros: Clean, easy to update followers
❌ Need joins ($lookup) to get follower info

2️⃣ Denormalized Part: Tweets + Likes + Retweets + Comments (Embedded Scheme)

Why denormalized?

Most reads: fetch tweets + likes + comments together.
Fast feed queries for user timeline.

Collection: Tweets

{
  "_id": 101,
  "user_id": 1,            // Alice
  "text": "Hello Twitter!",
  "likes": [
    { "user_id": 2 },      // Bob liked
    { "user_id": 3 }       // Charlie liked
  ],
  "retweets": [
    { "user_id": 2 }       // Bob retweeted
  ],
  "comments": [
    { "user_id": 3, "text": "Nice tweet!" }
  ],
  "created_at": "2026-03-29T08:00:00Z"
}


Diagram (Embedded Scheme):

Tweets
 ├─ _id
 ├─ user_id ---> Users._id
 ├─ text
 ├─ likes (embedded array)
 │    └─ user_id
 ├─ retweets (embedded array)
 │    └─ user_id
 └─ comments (embedded array)
      ├─ user_id
      └─ text


✅ Pros: Fetch tweet + likes + retweets + comments in one query
❌ Updates harder if repeated data changes

3️⃣ How it works together
User info & followers → Normalized (Refs)
Tweets + likes + retweets + comments → Denormalized (Embedded)

Flow Example:

Alice tweets → stored in Tweets collection with embedded likes, comments, retweets
Bob follows Alice → stored in Followers collection
Fetch Alice’s feed → one query on Tweets collection (fast read)


| Feature          | Normalization           | Denormalization                   |
| ---------------- | ----------------------- | --------------------------------- |
| Data type        | Users, Followers        | Tweets, Likes, Comments, Retweets |
| MongoDB scheme   | References (`$ref`)     | Embedded documents                |
| Best for         | Data that changes often | Read-heavy operations             |
| Example use case | Follower updates        | Timeline feed                     |


