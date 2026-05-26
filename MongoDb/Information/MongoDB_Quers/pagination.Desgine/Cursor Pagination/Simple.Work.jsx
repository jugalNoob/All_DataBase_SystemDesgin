1️⃣ First Part: Cursor Filter
if (cursor) {
   query._id = { $gt: cursor }
}


Meaning:

Find users whose _id is greater than the cursor


$gt = greater than

Example collection:

| _id | name  |
| --- | ----- |
| 1   | Rahul |
| 2   | Amit  |
| 3   | Neha  |
| 4   | Ravi  |
| 5   | Karan |
| 6   | Pooja |




First Request

Client calls:

GET /users?limit=3


Query becomes:

query = {}


MongoDB runs:

find({})
sort(_id:1)
limit(3)


Result:

1 Rahul
2 Amit
3 Neha

2️⃣ Next Cursor Creation
const nextCursor =
   users.length ? users[users.length - 1]._id : null


Explanation:

users[users.length - 1]


means last user in the array.

Example:

users = [1,2,3]

users.length = 3
users[3-1] = users[2]


So:

last user = 3


Next cursor becomes:

nextCursor = 3


API response:

{
 "data":[1,2,3],
 "nextCursor":3
}

3️⃣ Second Request

Client sends:

GET /users?limit=3&cursor=3


Now this line runs:

query._id = { $gt: 3 }


MongoDB query becomes:

find({_id:{$gt:3}})


Result:

4 Ravi
5 Karan
6 Pooja

4️⃣ Next Cursor Again

Last user:

6


Response:

{
 "data":[4,5,6],
 "nextCursor":6
}

5️⃣ Visual Flow
Database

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


First request

limit=3


Return

1 2 3
nextCursor = 3


Second request

cursor=3


Return

4 5 6
nextCursor = 6


Third request

cursor=6


Return

7 8 9

6️⃣ Why This Is Fast

Cursor pagination uses MongoDB index on _id.

So database jumps directly to:

_id > cursor


Instead of scanning thousands of records.

✅ This is why large systems use cursor pagination.

Companies like:

Facebook

Instagram

Twitter

use this pattern.




Step 2: Applying the Cursor
const cursor = req.query.cursor;: You grab the cursor from the request. The cursor is just the _id of the last item the user saw on the previous page.

if (cursor) { query._id = { $gt: new mongoose.Types.ObjectId(cursor) }; }: This is the magic of cursor pagination. MongoDB _ids contain a timestamp, meaning they are inherently chronological. By saying $gt (greater than) the cursor, you are telling the database: "Give me the records that were created immediately AFTER the last item I looked at."

Step 3: Fetching from the Database
.sort({ _id: 1 }): You sort ascending by _id. This is mandatory for cursor pagination so the database knows in what order to evaluate $gt.

.limit(limit + 1): This is a brilliant trick. If the user asks for 10 items, you ask the database for 11. That 11th item is a "scout" to see if there is another page of data waiting.

.lean(): This strips away all the heavy Mongoose specific methods and returns raw, plain JavaScript objects, making the query faster and less memory-intensive.

Step 4: Determining "Has More"
if (users.length > limit) { hasMore = true; users.pop(); }: Here, you check if you got that "scout" record. If you asked for 10 and got 11 (users.length > 10), you know there is at least one more page. You set hasMore to true, and then use users.pop() to remove that 11th record so you only send back the exact 10 the user requested.

Step 5: Generating the Next Cursor
const nextCursor = users.length > 0 ? users[users.length - 1]._id : null;:
 You look at the array of users you are about to send to the client. You 
 grab the _id of the very last item in the list. The frontend will save this 
 ID and send it back as the cursor parameter when they want the next page.
 


Step 6: Sending the Response
You package everything up nicely into a JSON object. You provide the raw data,
 but also essential metadata (count, hasMore, and the nextCursor) so the frontend 
 knows exactly how to handle the pagination UI (like a "Load More" button or
    infinite scroll).