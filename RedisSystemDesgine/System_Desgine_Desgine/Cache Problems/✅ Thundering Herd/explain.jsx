5. Thundering Herd


Meaning

Many clients wake up at the same time
 and hit the same resource.

Example:

At:

12:00 PM

All clients refresh:

100000 requests

At once.

Could be:

Cache expiry
Cron jobs
Polling systems
Retry storms
Example
Mobile App
   │
100000 users
   │
Refresh Feed

All together.

Redis
  │
MongoDB

Huge spike.

Solution
Jitter

Randomize refresh times.

Instead of:

12:00:00
12:00:00
12:00:00

Use:

12:00:02
12:00:10
12:00:15
Solution 2

Rate Limiting

100 requests/sec
Easy Memory Trick
Cache Penetration
Data does NOT exist.

Solution:

Bloom Filter
NULL Cache