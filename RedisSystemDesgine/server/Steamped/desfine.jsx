Cache Stampede

A cache stampede happens when the cache expires/misses and many users request the same data at the same time:

100 users
    ↓
products:phone ❌
    ↓
100 MongoDB queries ❌

Your Redis lock prevents that:

100 users
    ↓
products:phone ❌
    ↓
Redis Lock (NX)
    ↓
┌─────────────────┐
│ 1 request       │ → MongoDB → Redis
└─────────────────┘
    ↓
99 requests wait
    ↓
Redis cache ✅

So the proper name is:

Redis Distributed Lock for Cache Stampede Protection

And the pieces you learned are:

NX
↓
Only one request gets the lock

EX 10
↓
Lock automatically expires if something crashes

DEL
↓
Release lock when the request finishes

Cache EX 60
↓
Keep the database result in Redis for 60 seconds

Cache Stampede = the problem.
Redis Lock = the solution you're using.