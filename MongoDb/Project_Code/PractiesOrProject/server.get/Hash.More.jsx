1️⃣ Meaning of Has-More Pagination

hasMore is a boolean flag:

true  → more data exists
false → no more data


Example API response:

{
  "page": 2,
  "limit": 10,
  "hasMore": true,
  "data": [...]
}


Meaning:

You received 10 records
But database still has more records

2️⃣ Why We Use hasMore

Without hasMore, the frontend does not know if more pages exist.

Example:

Instagram feed
YouTube comments
Twitter timeline


They need to know:

Should I load more data?


So API sends:

hasMore = true


Frontend shows:

Load More Button
OR
Infinite Scroll

3️⃣ Example Database

Database:

1
2
3
4
5
6
7
8
9
10
11
12


User request:

limit = 5
page = 1


MongoDB query:

limit + 1 = 6


Result:

1 2 3 4 5 6


Now check:

6 > 5


So:

hasMore = true


Remove extra record:

users.pop()


Return:

1 2 3 4 5

4️⃣ Visual Flow
Client Request
   |
   v
GET /users?page=1&limit=5
   |
   v
Node.js API
   |
limit + 1 query
   |
   v
MongoDB returns 6 records
   |
Check if > limit
   |
   v
hasMore = true
remove extra record
   |
   v
Response

5️⃣ Final API Response
{
  "page": 1,
  "limit": 5,
  "hasMore": true,
  "data": [
    {},
    {},
    {},
    {},
    {}
  ]
}

6️⃣ Why This Is Better Than countDocuments()

Many beginners do this:

const total = await User.countDocuments()


Problem:

COUNT scan entire collection
Very slow for big data


But hasMore pagination:

Only fetches 1 extra record
Very fast

7️⃣ Where This Is Used in Real Systems

Common in:

Instagram feed
Twitter timeline
LinkedIn posts
YouTube comments
Amazon product list


Pattern:

Infinite Scroll Pagination

8️⃣ Interview Answer (Short)

If interviewer asks:

What is HasMore Pagination?

Answer:

HasMore pagination is a technique where the API fetches limit + 1 records to detect if additional data exists. If more records are returned than the requested limit, we set hasMore = true and remove the extra record before sending the response.

✅ Since you are preparing backend interview architecture, the next concept after this is very important:

Offset Pagination
Cursor Pagination
Keyset Pagination


Cursor pagination is used by Netflix, Twitter, Facebook.

If you want, I can also show: