1. Get the limit

const limit = Number(req.query.limit) || 10;

Suppose the request is:

/users?limit=5

Then:

limit = 5

If the user doesn't provide limit:

limit = 10

So this controls how many users to return.

2. Get the cursor

const cursor = req.query.cursor;

The cursor tells MongoDB:

"Start after this particular user."

For the first request, there is usually no cursor:

/users?limit=5

So:

cursor = undefined

For the next request:

/users?limit=5&cursor=66c...

Now the cursor contains the _id 
of the last user from the previous page.


3. Start with an empty query

let query = {};

This means:

Find all users.

Equivalent idea:

RegisterGet.find({})



4. If cursor exists, change the query

if (cursor) {

  query._id = { $gt: cursor };

}

$gt means greater than.

So if the previous page ended at:

_id = 100

MongoDB asks:

_id > 100

Therefore, it does not fetch the previous users again.

Think:

Users:


101
102
103
104
105
106
107
108

If cursor = 103:

_id > 103


104
105
106
107
108

Yes — you're mixing offset pagination and cursor pagination. They work differently.

1. Your example: 0 → 10 → 20

If you want:

Page 1: 0  → 10
Page 2: 10 → 20
Page 3: 20 → 30

that's usually offset pagination:

.skip(0).limit(10)
.skip(10).limit(10)
.skip(20).limit(10)

But your code:

query._id = { $gt: cursor };

is cursor pagination, not offset pagination.

What does find(query) do?

You have:

let query = {};


if (cursor) {
  query._id = { $gt: cursor };
}


const users = await RegisterGet.find(query);
First request

No cursor:

query = {};

Therefore:

RegisterGet.find({})

means:

Find users without any filter.

Suppose MongoDB has:

_id
101
102
103
104
105
106
107
108

It can return:

101
102
103
104
105
...
Second request

Suppose the first request returned:

101
102
103

The last ID is:

103

So frontend sends:

cursor=103

Now your code becomes:

query._id = { $gt: 103 };

So:

RegisterGet.find({
  _id: { $gt: 103 }
});

means:

Find users whose _id is greater than 103.

MongoDB finds:

104
105
106
107
108

Then .limit(3) gives:

104
105
106

So you don't use skip(3).

Now your main question: users.length - 1

You have:

users[users.length - 1]._id
Let's go step by step.

Suppose MongoDB has:

101
102
103
104
105
106
107
108
109
First request

There is no cursor:

const users = await RegisterGet.find({})
  .sort({ _id: 1 })
  .limit(3);

MongoDB gives:

101
102
103

Now:

users.length

is 3.

Array:

index     _id


0         101
1         102
2         103

So:

users[users.length - 1]._id

becomes:

users[3 - 1]._id
users[2]._id
103

Therefore:

nextCursor = 103;
Why save 103?

Because the next request needs to say:

"I already received everything up to 103. Now give me records greater than 103."

So the next request becomes:

const users = await RegisterGet.find({
  _id: { $gt: 103 }
})
.sort({ _id: 1 })
.limit(3);

MongoDB checks:

101 ❌
102 ❌
103 ❌
104 ✅
105 ✅
106 ✅
107 ✅

Because:

$gt: 103

means:

greater than 103.

Then:

.limit(3)

takes only:

104
105
106

Now we again take the last ID:

users[users.length - 1]._id

The result is:

104
105
106
       ↑
      last

So:

nextCursor = 106;
Next request
{
  _id: { $gt: 106 }
}

MongoDB gives:

107
108
109
Think of cursor as a bookmark 📖
First:
101 102 103
          ↑
       bookmark
          103


Next:
104 105 106
          ↑
       bookmark
          106


Next:
107 108 109
          ↑
       bookmark
          109

So users[users.length - 1]._id means "take the ID of the last user I just sent."

That ID becomes the starting point for the next page.

The $gt then says:

Start AFTER that last user.

That's why you get:

101 102 103
       ↓
   cursor 103
       ↓
104 105 106
       ↓
   cursor 106
       ↓
107 108 109

This is the core idea of cursor pagination.