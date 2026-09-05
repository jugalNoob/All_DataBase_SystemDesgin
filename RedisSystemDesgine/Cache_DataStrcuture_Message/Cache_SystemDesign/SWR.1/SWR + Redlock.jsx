       Client Request
              │
              ▼
         ┌───────────┐
         │  L1 Cache │
         └────┬──────┘
   L1 hit │      │ L1 miss
           ▼
         ┌───────────┐
         │ Redis L2 │
         └────┬──────┘
   Fresh │       │ Soft TTL expired
         ▼       ▼
     Return   Return stale data
      data        │
                 ▼
          ┌─────────────┐
          │ Redlock     │
          │ (Distributed│
          │ Lock)       │
          └────┬────────┘
  Lock acquired │ Lock not acquired
                ▼
       Fetch fresh data from DB
                │
      Update Redis + L1 Cache
                │
           Ready for next request




1:: Key Points to Explain Quickly

L1 Cache → fastest access

Redis → shared cache for all servers

SWR → serve stale while refreshing

Redlock → only one server refreshes cache

DB protected → high concurrency safe



2:: 💡 Pro Tip:

Draw L1 → Redis → Redlock → DB arrows

Use soft TTL and stale arrow to show background refresh

Highlight that users never wait for DB

This diagram alone can get you full marks if an interviewer
 asks about preventing cache stampedes in distributed systems.