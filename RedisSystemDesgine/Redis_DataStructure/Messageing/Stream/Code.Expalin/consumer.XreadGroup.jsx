Great question. This is the most important Stream command after XADD.

What is XREADGROUP?

XREADGROUP means:

"I am a member of a consumer group. Give me my assigned messages."

Normal XREAD
await redis.xRead(...)

Meaning:

Consumer:
"Show me messages."

Redis:

Order1
Order2
Order3

No consumer tracking.

No message ownership.

XREADGROUP
await redis.xReadGroup(
  'workers',
  'worker1',
  [{ key: 'orders', id: '>' }]
);

Meaning:

Worker1:
"I belong to group 'workers'.
Give me messages assigned to me."

Redis:

Order1
Order4
Full Flow
Step 1: Producer
await redis.xAdd(
  'orders',
  '*',
  {
    orderId: '101'
  }
);

Stream:

Order1
Order2
Order3
Order4
Order5
Order6
Step 2: Create Group
XGROUP CREATE orders workers $

Meaning:

Create team: workers
Step 3: Workers Join
workers

worker1
worker2
worker3
Step 4: Read Using XREADGROUP

Worker1:

await redis.xReadGroup(
  'workers',
  'worker1',
  [{ key: 'orders', id: '>' }]
);

Worker2:

await redis.xReadGroup(
  'workers',
  'worker2',
  [{ key: 'orders', id: '>' }]
);

Worker3:

await redis.xReadGroup(
  'workers',
  'worker3',
  [{ key: 'orders', id: '>' }]
);

Redis distributes:

worker1 -> Order1 Order4

worker2 -> Order2 Order5

worker3 -> Order3 Order6
Why Not Use XREAD?

With XREAD:

worker1 -> Order1 Order2 Order3

worker2 -> Order1 Order2 Order3

worker3 -> Order1 Order2 Order3

Duplicates.

With XREADGROUP:

worker1 -> Order1

worker2 -> Order2

worker3 -> Order3

No duplicates.

Real Email Example

Stream:

Email1
Email2
Email3

Workers:

EmailWorker1
EmailWorker2
EmailWorker3

Using XREADGROUP:

EmailWorker1 -> Email1

EmailWorker2 -> Email2

EmailWorker3 -> Email3

Each email sent once.

What does id: '>' mean?
[{ key: 'orders', id: '>' }]

Means:

Give me NEW messages
that have not yet been delivered
to any consumer in this group.

This is used most of the time.

Easy Analogy
Manager = Redis

Workers:
  worker1
  worker2
  worker3

Worker asks:

"Give me my next task."

That's XREADGROUP.

Manager replies:

worker1 -> Task A
worker2 -> Task B
worker3 -> Task C