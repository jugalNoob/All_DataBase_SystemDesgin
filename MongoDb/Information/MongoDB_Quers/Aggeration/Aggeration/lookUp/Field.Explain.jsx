Meaning of Every Field


1️⃣ from


from: "users"
Meaning

Which collection to join.

MongoDB reads:

users collection


2️⃣ localField
localField: "userId"

Field from current collection.

Here:

orders.userId
3️⃣ foreignField

foreignField: "_id"

Field from joined collection.

MongoDB matches:

orders.userId === users._id


4️⃣ as
as: "userInfo"

Result stored in:

userInfo:[]

Always returns ARRAY.

Even if one document matches.

Internal Working

MongoDB internally:

Read order document
       ↓
Take userId
       ↓
Search users collection
       ↓
Find matching _id
       ↓
Attach result as array