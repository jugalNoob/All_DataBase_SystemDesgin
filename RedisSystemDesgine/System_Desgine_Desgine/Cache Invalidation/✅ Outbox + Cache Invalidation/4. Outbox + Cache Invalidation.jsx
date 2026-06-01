4. Outbox + Cache Invalidation

Production-grade approach.

Used when cache deletion must never be lost.

Problem
Update MongoDB
     │
     ▼
Server Crashes
     │
     ▼
Redis DEL never happens

Cache becomes stale.

Solution

Store invalidation event in DB.

Flow
Step 1

Update user.

MongoDB User Updated
Step 2

Store event.

Outbox Table

{
  type:"USER_UPDATED",
  userId:101
}
Step 3

Worker reads event.

Worker
   │
   ▼
Redis DEL user:101
Step 4

Mark event processed.

processed=true
Diagram
API
 │
 ▼
MongoDB Transaction
 │
 ├── User Update
 │
 └── Outbox Event
       │
       ▼
Worker
       │
       ▼
Redis DEL
Why Big Companies Use It

Guarantees cache invalidation eventually happens.

Even after:

Crash
Restart
Deployment
Network issue
Use Cases

✅ Banking

✅ Payments

✅ Orders

✅ Inventory

✅ Financial Systems