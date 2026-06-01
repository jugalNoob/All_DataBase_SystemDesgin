In real-world system design, some MongoDB update operators are used much more frequently than others.

Top MongoDB Update Operators for System Design
1. $set (Most Common)

Update a field with a new value.

db.users.updateOne(
  { _id: userId },
  {
    $set: {
      name: "Jugal",
      email: "jugal@gmail.com"
    }
  }
)
Real-world
Update profile
Change password
Update order status
Update product details
2. $inc (Very Important)

Increase or decrease a number atomically.

db.posts.updateOne(
  { _id: postId },
  {
    $inc: { likes: 1 }
  }
)
Real-world
Like count
View count
Wallet balance
Inventory count
Login attempts
Interview Point

Instead of:

Read → Modify → Write

Use:

$inc

which is atomic and avoids race conditions.

3. $push

Add data to an array.

db.groups.updateOne(
  { _id: groupId },
  {
    $push: { members: userId }
  }
)
Real-world
Chat participants
Comments
Tags
Notifications
4. $addToSet

Add to array only if not already present.

db.posts.updateOne(
  { _id: postId },
  {
    $addToSet: { likedBy: userId }
  }
)
Real-world
Followers
Likes
User permissions
Roles

Prevents duplicates.

5. $pull

Remove from an array.

db.groups.updateOne(
  { _id: groupId },
  {
    $pull: { members: userId }
  }
)
Real-world
Unfollow
Leave group
Remove tag
Delete participant
6. $setOnInsert

Used with upsert.

db.users.updateOne(
  { email: "abc@gmail.com" },
  {
    $set: { lastLogin: new Date() },
    $setOnInsert: {
      createdAt: new Date()
    }
  },
  { upsert: true }
)
Real-world
User signup
First login
Create profile if not exists
7. $currentDate

Automatically set current date.

db.users.updateOne(
  { _id: userId },
  {
    $currentDate: {
      updatedAt: true
    }
  }
)
Real-world
Audit logs
Last modified timestamps
8. $unset

Remove a field.

db.users.updateOne(
  { _id: userId },
  {
    $unset: {
      oldField: ""
    }
  }
)
Real-world
Data cleanup
Schema migration
Instagram Example

Post document:

{
  _id: 1,
  caption: "My photo",
  likes: 100,
  likedBy: [],
  comments: []
}

User likes post:

db.posts.updateOne(
  { _id: 1 },
  {
    $inc: { likes: 1 },
    $addToSet: { likedBy: userId }
  }
)

User comments:

db.posts.updateOne(
  { _id: 1 },
  {
    $push: {
      comments: {
        userId,
        text: "Nice photo"
      }
    }
  }
)




Startup Interview Answer

If asked:

"Which MongoDB update operators do you use most in system design?"

Answer:

$set → Update fields
$inc → Counters (likes, views, inventory)
$push → Add items to arrays
$addToSet → Prevent duplicates
$pull → Remove array items
$setOnInsert → Upsert workflows
$currentDate → Timestamps
$unset → Remove fields

For backend engineers building APIs, chat systems, e-commerce platforms, and social media apps, $set, $inc, $push, $addToSet, and $pull are the operators you'll use most often.