2️⃣ SWR — Stale-While-Revalidate

SWR is slightly different.

The cache has become stale, but you still return the old data while refreshing it.

Fresh data
    │
    ▼
TTL/Freshness expires
    │
    ▼
STALE data
    │
    ├────────► User gets old data immediately
    │
    └────────► Background refresh
                       │
                       ▼
                      DB
                       │
                       ▼
                     Redis
Simple idea

"Give the user the old data now; make it fresh in the background."

Example:

Product price = ₹100

Data becomes stale

User requests
      ↓
Return ₹100 immediately
      ↓
Background:
DB → ₹95
      ↓
Redis = ₹95

The user didn't wait for the DB.