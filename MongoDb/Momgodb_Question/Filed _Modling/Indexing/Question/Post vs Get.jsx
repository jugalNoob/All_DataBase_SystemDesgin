| GET                       | POST                   |
| ------------------------- | ---------------------- |
| Fetch data                | Create/modify data     |
| Read-only                 | Write operation        |
| Can be cached             | Usually not cached     |
| Uses URL query params     | Uses request body      |
| Used for filtering/search | Used for insert/update |




2. Where indexing comes in?

Indexing is database-level, not HTTP-level.

So:

👉 GET → usually READ query → can use index
👉 POST → usually WRITE operation → index is updated

⚡ 3. Why GET feels faster with index?

Because GET APIs are mostly:

SELECT / FIND operations

Example:

GET /users?email=john@gmail.com

MongoDB:

db.users.find({ email: "x" })

👉 Uses index:

IXSCAN → O(log n)
🚀 Flow:
Request (GET)
 → MongoDB uses index
 → Direct lookup
 → Fast response
⚡ 4. Why POST feels slower?

POST usually does:

INSERT / UPDATE / DELETE

Example:

POST /users

MongoDB:

db.users.insertOne(...)
🚨 Why slower?

Because MongoDB must:

1. Write data
2. Update all indexes

Example:

If you have indexes:

email, name, country, date

Then POST must:

Insert document
→ update email index
→ update name index
→ update country index
→ update date index

👉 More indexes = slower write

🧠 5. Key insight (VERY IMPORTANT)
✔ GET:
uses index
no index modification
fast lookup
❌ POST:
writes data
updates all indexes
extra overhead
⚡ 6. BUT IMPORTANT TRICK (Interview trap)
❓ Is GET always faster than POST?

👉 NO

Because:

GET can be slow if:
no index → COLLSCAN
large dataset returned
no filtering
POST can be fast if:
simple insert
no heavy indexes
low write load
🚀 7. Real production example
GET API (fast path)
GET /users?email=test@gmail.com

✔ Uses:

unique index
IXSCAN
O(log n)
POST API (write path)
POST /users

✔ Does:

insert document
update indexes
write to disk
🧠 8. Why index is NOT used in POST?

Because POST is not searching.

Index is used for:

SEARCH / FILTER / SORT

But POST is:

WRITE operation
⚡ 9. Deep concept (senior level)
MongoDB internal behavior:
GET:
Read → check index → fetch document
POST:
Write document → update B-tree indexes → flush to disk
🚀 10. Simple analogy
GET = Searching in index book

👉 Fast lookup

POST = Adding a new page + updating index

👉 Slower because updates required

🧠 11. One-line interview answer

👉 “GET is faster in many cases because it performs read operations that can directly use indexes (IXSCAN), while POST involves writing data and updating all related indexes, which adds overhead; however, performance depends on query design, not HTTP method itself.”

🔥 12. Final key takeaway

✔ Index helps READ speed
❌ Index hurts WRITE speed