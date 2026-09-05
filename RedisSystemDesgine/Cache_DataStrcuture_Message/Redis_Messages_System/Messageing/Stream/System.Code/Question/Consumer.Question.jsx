| Command         | Easy Meaning                                  |
| --------------- | --------------------------------------------- |
| `XGROUP CREATE` | Create a consumer team/group                  |
| `XREADGROUP`    | Consumer reads messages assigned to its group |




es ✅, that's a good way to think about it.

XGROUP CREATE
await redis.xGroupCreate(
  'emailStream',
  'emailWorkers',
  '$',
  { MKSTREAM: true }
);

Meaning:

Create a team/group called:

emailWorkers

Architecture:

emailStream
      |
      v

+----------------+
| emailWorkers   |
+----------------+

worker1
worker2
worker3

XGROUP itself does not read messages.

It just creates the group structure.

XREADGROUP
await redis.xReadGroup(
  'emailWorkers',
  'worker1',
  [
    {
      key: 'emailStream',
      id: '>'
    }
  ]
);

Meaning:

worker1:

"I belong to emailWorkers.
Give me my assigned messages."

Redis replies:

Email1
Email4
Easy Memory
XGROUP
Create Team
emailWorkers

worker1
worker2
worker3
XREADGROUP
Ask Team Manager
for work
worker1:
Give me my job

Redis:
Take Email1
Full Flow
Producer
   |
 XADD
   |
   v

emailStream

Email1
Email2
Email3
Email4
Email5
Email6

   |
   v

XGROUP CREATE

emailWorkers

   /   |   \
  /    |    \

W1    W2    W3

   |
   |
XREADGROUP

Redis distributes:

W1 -> Email1 Email4

W2 -> Email2 Email5

W3 -> Email3 Email6
Interview One-Liner