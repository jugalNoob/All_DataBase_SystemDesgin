Yes ✅ Exactly.

XGROUP is used when you have multiple consumers/workers and you want Redis to distribute messages among them.

Without XGROUP

Stream:

Order1
Order2
Order3

Consumer 1:

xRead(...)

Consumer 2:

xRead(...)

Consumer 3:

xRead(...)

Result:

Consumer1 -> Order1 Order2 Order3

Consumer2 -> Order1 Order2 Order3

Consumer3 -> Order1 Order2 Order3

Everyone can read the same messages.

With XGROUP

Create group:

XGROUP CREATE orders workers $

Consumers:

worker1
worker2
worker3

Read using:

XREADGROUP

Stream:

Order1
Order2
Order3
Order4
Order5
Order6

Redis distributes:

worker1 -> Order1 Order4

worker2 -> Order2 Order5

worker3 -> Order3 Order6

Each message is assigned to one consumer in the group.

Real Node.js Example
Producer
await redis.xAdd(
  'orders',
  '*',
  {
    orderId: '101'
  }
);
Create Group
await redis.xGroupCreate(
  'orders',
  'workers',
  '$',
  { MKSTREAM: true }
);
Worker 1
await redis.xReadGroup(
  'workers',
  'worker1',
  [{ key: 'orders', id: '>' }]
);
Worker 2
await redis.xReadGroup(
  'workers',
  'worker2',
  [{ key: 'orders', id: '>' }]
);

Redis decides which worker gets which message.

Easy Memory
XREAD
=
Everyone can read

XGROUP + XREADGROUP
=
Redis distributes work

Think:

Stream
   |
   v

+-----------+
|  XGROUP   |
+-----------+
   /   |   \
  /    |    \
 W1   W2    W3

Order1 -> W1
Order2 -> W2
Order3 -> W3
Interview Answer

XGROUP creates a consumer group. When multiple consumers read with XREADGROUP, Redis distributes messages among them so that each message is processed by only one consumer in the group, enabling load balancing and retry tracking.