If you mean the same Redis queue key, yes. All workers can use the same key, but Redis gives each job to only one worker.

Queue key: "jobs"

Producer
   ↓
LPUSH "jobs" A
LPUSH "jobs" B
LPUSH "jobs" C
   ↓
Redis List: [C, B, A]
   ↓
   ├── Worker 1 → RPOP "jobs" → A
   ├── Worker 2 → RPOP "jobs" → B
   └── Worker 3 → RPOP "jobs" → C

So:

Same queue key ≠ same message.

The key "jobs" identifies the same queue, while each RPOP removes a different available job.

Compare with Pub/Sub

Pub/Sub:

Channel: "jobs"
       ↓
Message A
   ├──→ Sub 1 → A
   ├──→ Sub 2 → A
   └──→ Sub 3 → A

Redis Queue:

Queue key: "jobs"
       ↓
A, B, C
 ↓  ↓  ↓
W1 W2 W3

So the key/channel name can be the same, but the delivery behavior is completely different.