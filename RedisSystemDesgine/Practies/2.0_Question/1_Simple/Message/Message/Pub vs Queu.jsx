Yes, the result can be similar (message/job can be lost), 
but the mechanism is different.

Redis Pub/Sub
Publisher
   ↓
Channel
   ↓
Subscriber receives message
   ↓
❌ No storage

If the subscriber is offline, the message is already missed.

Simple Redis Queue


Producer
   ↓
Redis List
   ↓
Worker takes/removes job
   ↓
❌ Worker crashes

Here the job was stored, but it can be lost because the worker removed it before completing the work.

Main difference


| Redis Pub/Sub                      | Redis Queue                        |
| ---------------------------------- | ---------------------------------- |
| Message is **not stored**          | Job **is stored**                  |
| Broadcast to subscribers           | Usually one worker processes a job |
| Offline subscriber misses it       | Job can wait for worker            |
| No acknowledgment in basic Pub/Sub | Can design acknowledgment/retry    |
| Real-time events                   | Background work                    |


So remember:

Pub/Sub: lost because it wasn't stored.

Simple queue: can be lost if removed before successful processing.