           ┌───────────────┐
           │   Client      │
           └───────┬───────┘
                   │ Request
                   ▼
           ┌───────────────┐
           │   L1 Cache    │  <-- Ultra-fast in-memory
           └───────┬───────┘
       L1 hit │     │ L1 miss
               ▼
           ┌───────────────┐
           │   Redis L2    │  <-- Shared cache
           └───────┬───────┘
       Redis hit │     │ Redis miss or soft expired
                  ▼
        ┌─────────────────────────┐
        │ Soft TTL Expired?        │
        └───────┬─────────────────┘
    No │       │ Yes
       ▼       ▼
Return fresh  ┌─────────────────────────────┐
data         │ Serve stale data immediately│
             │ Refresh cache in background │
             └─────────────┬──────────────┘
                           │
                   ┌───────────────┐
                   │  Redlock      │  <-- Distributed lock
                   └───────┬───────┘
           Lock acquired │ Lock not acquired
                         ▼
                  Wait / Serve stale
                         │
          ┌───────────────────────────┐
          │ Fetch fresh data from DB  │
          │ Update Redis & L1 cache  │
          └───────────────────────────┘



          Step-by-Step Explanation

Check L1 Cache

Fastest access. If hit → return immediately.

Check Redis (L2)

If fresh → return immediately

If soft TTL expired → return stale, trigger background refresh

Background Refresh

Acquire Redlock → ensures only one server refreshes the cache

Fetch fresh data from DB → update Redis + L1

Serve Response

Users always get fast response

Database is protected from overload

Hard TTL

If cache fully expired → fetch from DB directly, store new cache




💡 Interview Tip

You can explain this in 30 seconds:

“We use L1 + Redis caching with Stale-While-Revalidate and Redlock.
Soft TTL serves stale data while one server refreshes the cache in the background.
Redlock ensures only one server refreshes in distributed systems, preventing DB overload.
Hard TTL ensures fully expired data is refreshed from DB. Randomized TTL prevents cache avalanche.
This design gives fast responses, high concurrency, and safe cache refreshes.”