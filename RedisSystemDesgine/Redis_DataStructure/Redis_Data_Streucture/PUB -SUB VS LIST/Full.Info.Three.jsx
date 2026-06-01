Architecture Comparison
1. Pub/Sub
Publisher
    |
    v
 Redis Channel
   / | \
  v  v  v
Sub1 Sub2 Sub3


Behavior
all subscribers receive message
if offline → lost forever


Best For

live chat

websocket notifications

multiplayer games

typing indicators



3. Stream
Producer
    |
    v
Redis Stream
    |
Consumer Group
  /   |   \
 C1   C2  C3

Behavior

persistent events

retries

acknowledgements

replay support

pending tracking


Best For

scalable microservices
event sourcing
analytics
payment systems
distributed systems



| Type          | Meaning               |
| ------------- | --------------------- |
| At-most-once  | Message may be lost   |
| At-least-once | Retry until delivered |
| Exactly-once  | No duplicates ever    |



::Pub/Sub Delivery

Publisher -> Subscriber

If subscriber crashes:

Message LOST


::List Delivery


Producer -> Queue -> Worker

If worker crashes after pop:

Possible message loss



::Stream Delivery
Producer -> Stream -> Consumer Group

If worker crashes:

Message remains pending

Another worker can reclaim.




| Command    | Purpose                |
| ---------- | ---------------------- |
| XADD       | Add event              |
| XREAD      | Read stream            |
| XGROUP     | Create group           |
| XREADGROUP | Read in consumer group |
| XACK       | Acknowledge            |
| XPENDING   | Check pending          |
| XCLAIM     | Claim stuck messages   |



| System                     | Redis Feature     |
| -------------------------- | ----------------- |
| Live Notification System   | Pub/Sub           |
| BullMQ Queue               | List + Sorted Set |
| Event-Driven Microservices | Stream            |
| Chat Typing Indicator      | Pub/Sub           |
| Payment Retry System       | Stream            |
| Analytics Event Pipeline   | Stream            |
| OTP Queue                  | List              |
| Multiplayer Game Events    | Pub/Sub           |




nterview-Level Summary
Use Pub/Sub when:


real-time only
message loss acceptable
broadcast needed


Use List when:
simple queues needed
worker processing required
moderate reliability enough


Use Stream when:
high reliability required
retries important
event history needed
microservices architecture exists

scalable async processing needed


 
Easy Analogy



Most Important Interview Point

Pub/Sub
Fast but unreliable


List
Reliable queue but limited scaling

Stream
Modern event streaming system

