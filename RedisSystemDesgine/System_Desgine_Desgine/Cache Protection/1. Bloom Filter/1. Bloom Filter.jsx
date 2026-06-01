1. Bloom Filter
Problem Solved

✅ Cache Penetration

Without Bloom Filter

User requests:

GET /user/99999999

Flow:

Redis MISS
    │
    ▼
MongoDB MISS

Attacker sends:

1 Million Fake IDs

MongoDB gets overloaded.


::--::

With Bloom Filter

Before Redis:

Request
   │
   ▼
Bloom Filter

Bloom Filter knows which IDs may exist.

If ID definitely doesn't exist:

Reject

No Redis.

No MongoDB.


::--::

Easy Analogy

Think of a security guard.

Visitor
   │
   ▼
Security Guard

If visitor name isn't on the list:

Don't enter building

Bloom Filter = Security Guard.


Use Cases::-::

User IDs
Product IDs
Order IDs
URL Shortener



