Perfect 👍 — I’ll give you FAANG-level system design questions based on YOUR Redis + caching diagrams.

These are exactly the type of questions asked in:

Amazon
Google
Meta
Netflix
Startup senior backend rounds
🚀 🔥 FAANG SYSTEM DESIGN QUESTIONS (Redis + Cache Focus)
🧠 1. URL Shortener System (Bit.ly)

👉 Based on:

Cache Aside
Redis String
DB fallback
❓ Question:

Design a URL shortener that handles:

100M URLs
Fast redirect (<10ms)
Analytics tracking
🧠 2. Rate Limiter System (VERY IMPORTANT)

👉 Based on:

INCR + EXPIRE
Redis String
❓ Question:

Design API rate limiter:

1000 requests/min per user
Must be distributed (multi-server)
🧠 3. Instagram Feed System

👉 Based on:

Redis Cache
ZSET (ranking)
Fan-out design
❓ Question:

Design Instagram feed:

Show latest posts
Ranked feed (likes + time)
Handle 100M users
🧠 4. Leaderboard System (Gaming / LeetCode style)

👉 Based on:

Sorted Set (ZSET)
❓ Question:

Design leaderboard system:

real-time ranking
top 100 users
fast updates
🧠 5. Notification System (WhatsApp / Instagram)

👉 Based on:

Pub/Sub
Streams
Redis Queue
❓ Question:

Design notification system:

real-time push
offline storage
retry mechanism
🧠 6. Distributed Lock System (Payment / Booking)

👉 Based on:

SET NX EX
Redlock
❓ Question:

Design system that prevents:

double booking
double payment
race conditions
🧠 7. Trending System (YouTube / Twitter trending)

👉 Based on:

ZSET + INCR
sliding window
❓ Question:

Design trending system:

top videos per hour/day
real-time updates
🧠 8. Session Management System (Login system)

👉 Based on:

Redis String + TTL
❓ Question:

Design authentication system:

login session storage
auto expiry
multi-device login control
🧠 9. E-commerce Cart System (Amazon)

👉 Based on:

Hash
Cache Aside pattern
❓ Question:

Design shopping cart:

add/remove items
persistent cart
fast access
🧠 10. Chat System (WhatsApp / Messenger)

👉 Based on:

Pub/Sub
Streams
Redis + DB
❓ Question:

Design chat system:

real-time messaging
offline messages
message ordering
🧠 11. Cache System for High Traffic API

👉 Based on:

Cache Aside
Write Through
TTL
❓ Question:

Design caching layer:

reduce DB load
handle 1M QPS
avoid stale data
🧠 12. URL Ranking System (Your project level 🚀)

👉 Based on:

ZSET + INCR
❓ Question:

Design system:

track most visited URLs
real-time ranking
top 10 trending URLs
🧠 13. Social Media Like System

👉 Based on:

INCR / SET / ZSET
❓ Question:

Design like system:

prevent duplicate likes
real-time count
high scalability
🧠 14. Cache Invalidation System (VERY IMPORTANT)

👉 Based on:

TTL + Event based + Tag based
❓ Question:

Design cache invalidation:

when DB changes
keep cache consistent
avoid stale data
🧠 15. Distributed Analytics System

👉 Based on:

INCR + ZSET + Streams
❓ Question:

Design analytics system:

track user clicks
real-time dashboard
scalable to millions of events
🔥 HOW FAANG WILL TEST YOU

They will NOT ask:

“What is Redis?”

They WILL ask:

👉 “How will you design Instagram feed using Redis + cache + DB?”

👉 “How will you prevent cache stampede in production?”

👉 “How will you scale rate limiter globally?”

🧠 WHAT YOU SHOULD PRACTICE

For EACH question, you must answer:

Requirements
High-level design
Data flow
Redis usage
Scaling strategy
Failure handling
🚀 NEXT STEP (IMPORTANT)

If you want real interview training, I can:

🔥 Option 1

👉 
Ask you these questions one by one (mock interview)

🔥 Option 2

👉 
Give “perfect FAANG answers” for all 15

🔥 Option 3

👉 
Draw full architecture diagrams for each

🔥 Option 4

👉 
Simulate Amazon/Google interview (real pressure style)