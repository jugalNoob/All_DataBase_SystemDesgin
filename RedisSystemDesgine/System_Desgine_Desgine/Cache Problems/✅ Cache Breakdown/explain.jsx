2. Cache Breakdown

2. Cache Breakdown

Also called Hot Key Breakdown.

Meaning

One very popular key expires.

Example:

product:iphone

Gets:

10000 requests/sec

Suddenly:

TTL expires

Now:

10000 users
      │
      ▼
Redis MISS
      │
      ▼
MongoDB

Database gets hammered.

Solution



Distributed Lock

Only one request goes to DB.

Request 1
    │
    ▼
MongoDB

Other requests wait.

Request 2
Request 3
Request 4

Then read from cache.


//SWR 
//Redis Lock use 