This pattern is called “Has-More Pagination with Over-Fetch”. It’s commonly used with cursor pagination in Node.js APIs using MongoDB.

1️⃣ Why this code exists

When you return paginated data, the client often wants to know:

Is there another page after this?


So the API returns something like:

{
  "data": [...],
  "hasMore": true
}


To detect that, we fetch one extra record.

2️⃣ Example Query

Instead of:

.limit(limit)


We do:

.limit(limit + 1)


Example:

limit = 5


MongoDB returns:

6 records

3️⃣ How the Code Works
Code
let hasMore = false;

if (users.length > limit) {
  hasMore = true;
  users.pop();
}

Step 1 — MongoDB returns extra record

Requested:

limit = 5


Database returns:

6 users


Example:

1
2
3
4
5
6

Step 2 — Check if extra record exists
users.length = 6
limit = 5


Condition:

6 > 5


So:

hasMore = true

Step 3 — Remove extra record
users.pop()


Removes the last element.

Before:

[1,2,3,4,5,6]


After:

[1,2,3,4,5]

Step 4 — API Response
{
 "data": [1,2,3,4,5],
 "hasMore": true
}


Meaning:

There are more users after this page

4️⃣ Visual Flow

Database:

1
2
3
4
5
6
7
8


Client request:

limit=5


API fetches:

limit+1 = 6


Returned from DB:

1 2 3 4 5 6


Check:

6 > 5


So:

hasMore = true


Remove extra:

1 2 3 4 5




5️⃣ Final API Pattern
const users = await User.find(query)
  .sort({_id:1})
  .limit(limit + 1)

let hasMore = false

if (users.length > limit) {
  hasMore = true
  users.pop()
}

res.json({
  data: users,
  hasMore
})

6️⃣ Why Big Systems Use This

Large systems like:

Facebook

Instagram

Twitter

use cursor pagination + hasMore detection because it:

✅ avoids expensive skip() queries
✅ works with millions of records
✅ gives clean API pagination