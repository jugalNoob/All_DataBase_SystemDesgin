Redis Stream

Redis Stream is an advanced data structure used for:

event streaming
message queues
real-time pipelines
microservices communication

It is similar to:

Apache Kafka (lightweight version)
Simple Definition

A Redis Stream is:

an append-only log of events/messages.

Messages stay stored in order.

Consumers can:

read later
replay old messages
process in groups
acknowledge processing
Why Redis Created Streams?

Problem with Pub/Sub:

messages lost if consumer offline
no history
no retry

Problem with List:

limited consumer management
no replay system
weak scaling for large event systems

Streams solve these problems.

Stream Architecture
Producer
   |
   v
Redis Stream
   |
Consumer Groups
   |
Consumers
Real World Example

Imagine:

ecommerce order system

Events:

Order Created
Payment Success
Email Sent
Inventory Updated

Each event stored in stream.

Different services consume independently.

Step-by-Step Redis Stream
Step 1: Add Event
XADD orders * user jugal product laptop price 50000

Meaning:

orders → stream name
* → auto generate ID
rest → event fields
Result
1716280000000-0

Auto-generated stream ID.

Format:

timestamp-sequence

Example:

1716280000000-0
1716280000000-1
Stream Internally
orders
 ├── ID: 1716280000000-0
 │     user=jugal
 │     product=laptop
 │
 ├── ID: 1716280001000-0
 │     user=aman
 │     product=mobile

Like event logs.

Step 2: Read Stream
XREAD COUNT 2 STREAMS orders 0

Meaning:

read 2 messages
start from beginning
Read Only New Messages
XREAD BLOCK 0 STREAMS orders $

Meaning:

wait for new events
real-time streaming

Similar to Kafka consumers.

Consumer Groups (Most Important)

This is the biggest power of Streams.

Why Consumer Groups?

Without groups:

every consumer reads everything

With groups:

load distributed automatically
Create Group
XGROUP CREATE orders workers 0

Meaning:

stream = orders
group = workers
Consumers Inside Group
workers group
   |
   |---- consumer1
   |---- consumer2
   |---- consumer3

Redis distributes messages.

Read Using Group

Consumer 1:

XREADGROUP GROUP workers consumer1 COUNT 1 STREAMS orders >

Consumer 2:

XREADGROUP GROUP workers consumer2 COUNT 1 STREAMS orders >
Result

Redis automatically load balances.

Example:

Message1 -> consumer1
Message2 -> consumer2
Message3 -> consumer3
Acknowledgement (Very Important)

After processing:

XACK orders workers 1716280000000-0

Meaning:

message processed successfully
Why ACK Important?

If consumer crashes before ACK:

Redis knows:

message not completed

Another consumer can retry.

This makes Streams reliable.

Pending Messages

Redis tracks:

processed
unprocessed
stuck messages

Command:

XPENDING orders workers

Very useful in production systems.