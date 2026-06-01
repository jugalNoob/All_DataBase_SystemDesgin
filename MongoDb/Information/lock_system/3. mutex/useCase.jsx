Redis Distributed Mutex

Store lock in Redis.

Server 1
     │
     ▼
   Redis
     ▲
     │
Server 2

Server 1:

SET lock payment_123

Redis:

Lock Created

Server 2:

Check lock

Redis:

Already Locked

Server 2 waits.

Now all servers share the same lock.

Real Use Cases
1. Payment Processing

User clicks:

Pay
Pay
Pay

Mutex ensures:

Only one payment executes
2. Inventory

Stock:

iPhone = 1

Mutex ensures:

Only one customer buys it
3. Cron Jobs

Three servers:

Server A
Server B
Server C

Daily email job.

Without mutex:

A sends email
B sends email
C sends email

3 emails sent.

With Redis mutex:

A gets lock
B waits
C waits

Only one execution.