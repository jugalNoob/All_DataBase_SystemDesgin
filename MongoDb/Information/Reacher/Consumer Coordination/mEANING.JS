Since you already know Kafka Consumer and Consumer Group, the next concept is Consumer Coordination.

First Understand the Problem

Suppose a topic has:

Orders Topic

Partition 0
Partition 1
Partition 2

And Consumer Group:

Consumer A
Consumer B
Consumer C

Kafka must decide:

Partition 0 → Consumer A
Partition 1 → Consumer B
Partition 2 → Consumer C

Question:

Who decides which consumer gets which partition?

Answer:

Consumer Group Coordinator.



:::::::::::::::::::_________________:::::::::::::::::::::

What is Consumer Coordinator?

A Consumer Coordinator (also called Group Coordinator) is a Kafka broker responsible for managing a consumer group.

Its job is:

Track Consumers
Assign Partitions
Monitor Health
Handle Rebalancing
Store Offsets

Think of it as a manager.

Consumers
     │
     ▼
Coordinator
     │
     ▼
Partition Assignment


:::::::::::-----------------::::::::::::::::

Real World Example

Imagine a delivery company.

Orders
     │
     ▼
Manager
     │
 ┌───┼───┐
 ▼   ▼   ▼
A   B   C

Manager decides:

A → Area 1
B → Area 2
C → Area 3

Kafka Coordinator works similarly.
//#endregion

:::::::::::::::::::::::::::::::::__________::::::::::::::::::

When Consumer Starts

Consumer joins group:

Consumer A joins Group

Coordinator records:

Group:
A

Then:

Consumer B joins Group

Coordinator records:

Group:
A
B

Then:

Consumer C joins Group

Coordinator records:

Group:
A
B
C

Now coordinator assigns partitions.

::::::::::::::::::::::::::::::::::_________________::::::::::::::::::::::



Example Assignment

Topic:

Orders

P0
P1
P2

Consumers:

A
B
C

Assignment:

P0 → A
P1 → B
P2 → C

Coordinator sends assignment to consumers.


::::::::::::::::::::::::::::::::::::::::::::::_______________::::::::::::::::::

What Happens if Consumer B Crashes?

Current state:

P0 → A
P1 → B
P2 → C

Consumer B dies.

Coordinator detects:

B Missing

Now:

P1 has no consumer

Coordinator triggers:

Rebalancing

New assignment:

P0 → A
P1 → C
P2 → C

or

P0 → A
P1 → A
P2 → C

depending on the assignment strategy.


::::::::::::::::::::::::::::::::::::::::::::::::::


How Does Coordinator Detect Failure?

Consumers continuously send:

Heartbeat
Heartbeat
Heartbeat
Heartbeat

to coordinator.

Like:

"I'm alive"
"I'm alive"
"I'm alive"

If heartbeats stop:

Consumer considered dead

Coordinator starts rebalance.


::::::::::::::::::::::::::::::::::::::

Consumer Group Metadata

Coordinator stores:

Group ID
Members
Assignments
Offsets
Generation ID

Example:

Group: order-service

Members:
A
B
C


