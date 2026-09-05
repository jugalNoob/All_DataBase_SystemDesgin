Prewarming:

"I know users will need this soon, 
so cache it beforehand."


3️⃣ Cache Prewarming

Prewarming means putting data into the cache BEFORE users need it.

Imagine your website normally gets:

10,000 users/hour

But you know tomorrow at 10 AM there will be a huge sale.

You can prewarm:

9:50 AM

DB
 ↓
Redis

popular products
popular categories
homepage
sale products

Then:

10:00 AM
     ↓
100,000 users
     ↓
Redis HIT ✅
Simple idea

"I know users will need this data, so put it into Redis beforehand."
