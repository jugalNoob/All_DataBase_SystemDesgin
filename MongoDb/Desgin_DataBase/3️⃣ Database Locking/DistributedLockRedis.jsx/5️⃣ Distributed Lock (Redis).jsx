5️⃣ Distributed Lock (Redis)
Problem

Normal DB locks work only inside ONE database.

But modern systems have:

API Server 1
API Server 2
API Server 3

All servers need shared lock.

Solution

Use Redis distributed lock.

Real Example

Coupon system:

Only first 100 users get coupon

Without distributed lock:

Server 1 gives coupon
Server 2 gives coupon
Server 3 gives coupon

Limit exceeded ❌
Redis Lock Flow
Server 1
   ↓
SET lock:user123 true NX EX 10

NX = only set if not exists
EX = expire after 10 sec

If lock exists:

other servers wait/retry
Distributed Lock Diagram
API 1 ───┐
API 2 ───┼──→ Redis Lock
API 3 ───┘

Only one gets lock ✅
Where Use Redis Lock?