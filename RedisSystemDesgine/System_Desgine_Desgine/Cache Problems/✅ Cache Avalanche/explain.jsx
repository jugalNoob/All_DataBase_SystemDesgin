3. Cache Avalanche
Meaning

Many keys expire at the same time.

Example:

product:1
product:2
product:3
product:4
product:5

All have:

TTL = 3600

At:

12:00 PM

All expire.

Now:

Millions of Redis MISS

Then:

Millions of MongoDB Queries

DB may crash.

Solution
Add Jitter

Instead of:

3600
3600
3600
3600

Use:

3600
3650
3720
3890

Random expiration.

Solution 2

Multi-level cache.

Node Cache
   │
Redis
   │
MongoDB