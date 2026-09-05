Very simple:

📢 Broadcast = Tell everyone

One message goes to everyone.

Publisher
   ↓
  "Hello"
   ↓
 ┌────┬────┬────┐
 ↓    ↓    ↓
 A    B    C

A, B, and C all receive "Hello".

Example:
USER_CREATED → Email + Analytics + Notification all receive the event.

👷 Work sharing = Give work to one worker

Many jobs are divided between workers.

Queue
 ↓
A  B  C
↓  ↓  ↓
W1 W2 W3
Worker 1 → A
Worker 2 → B
Worker 3 → C

Each job is normally processed by one worker.

Remember

Broadcast = Everyone gets the same message.
Work sharing = Workers divide different jobs.