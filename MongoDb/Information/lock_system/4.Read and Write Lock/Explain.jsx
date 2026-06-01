Easy Memory Trick
Mutex:
1 Reader
1 Writer
Everyone waits

Read/Write Lock:
Many Readers
1 Writer
Better Performance




Yes, that's basically the difference.

Let's use a GET API example.

Using Mutex for GET API

Suppose:

GET /products/1

Three users call it:

User A
User B
User C

With a Mutex:

User A → Read Product ✓

User B → Wait

User C → Wait

After A finishes:

User B → Read Product ✓

User C → Wait

After B finishes:

User C → Read Product ✓

This works, but it is very slow.

Using Read Lock

Same API:

GET /products/1

Three users call it:

User A
User B
User C


:::::::::::::::::::::::::::::::::::


Read Lock allows:

User A → Read ✓

User B → Read ✓

User C → Read ✓

All at the same time.

Much faster.


When Writer Comes

Suppose an admin updates the product:

PUT /products/1

Admin wants to change:

Price = 80000

Now:

GET User A → Reading
GET User B → Reading
GET User C → Reading

Admin PUT → Wait

When readers finish:

Admin PUT → Update Price ✓

During update:

New GET Requests → Wait

Then:

Update Finished

Readers Allowed Again
Easy Rule
Mutex
GET → One at a time

PUT → One at a time

Everyone waits
Read/Write Lock
GET → Many at a time

PUT → One at a time

During PUT:
GET waits
PUT waits
Real Backend Projects
Product Catalog
Amazon Product Page

GET requests = Millions

Price updates = Few

Read/Write Lock is better.

News Website
Read Article = Millions

Edit Article = Few

Read/Write Lock is better.

Banking
Balance Update
Money Transfer
Payment

Usually we don't use a Read/Write Lock pattern directly.

We use:

Database transactions
Row locks
Optimistic locking
Pessimistic locking

because correctness is more important than read performance.

For Node.js + MongoDB

In most real projects, you normally do not manually create a Read/Write Lock around GET APIs.

Instead:

GET APIs
    ↓
MongoDB handles concurrent reads

PUT APIs
    ↓
Transactions / Atomic Updates / Locks

So the concept is:

Mutex
  ↓
Only 1 request works

Read/Write Lock
  ↓
Many GET requests work together
Only 1 writer updates