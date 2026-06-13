Redis Pub/Sub Interview Questions & Simple Answers
1. What is Redis Pub/Sub?

A messaging system where a publisher sends messages and subscribers receive them instantly.

Publisher
    |
 PUBLISH
    |
 Redis
    |
SUBSCRIBE
    |
Subscribers
2. What is a Publisher?

The sender of messages.

publisher.publish('news', 'Hello');

Publisher sends data.

3. What is a Subscriber?

The receiver of messages.

subscriber.subscribe('news');

Subscriber listens for messages.

4. What is a Channel?

A topic where messages are sent.

news
chat
notifications

Think:

WhatsApp Group
=
Channel
5. What does PUBLISH do?

Sends a message to a channel.

publisher.publish(
  'news',
  'Breaking News'
);
6. What does SUBSCRIBE do?

Starts listening to a channel.

subscriber.subscribe('news');
7. Can multiple subscribers listen to the same channel?

✅ Yes

news channel

Subscriber1
Subscriber2
Subscriber3

All receive the message.

8. Can multiple publishers publish to the same channel?

✅ Yes

Publisher1
Publisher2
Publisher3
     |
     v
news channel
9. Does Redis Pub/Sub store messages?

❌ No

Message disappears after delivery.

10. What happens if no subscriber is listening?

Message is lost.

publish('news', 'Hello');

No subscriber:

Message Lost
Intermediate
11. Why is Redis Pub/Sub considered real-time messaging?

Messages are delivered immediately.

Publish
   |
Instant Delivery
12. Can Pub/Sub replay old messages?

❌ No

Old messages are not stored.

13. What happens if a subscriber is offline?

Message is lost.

Subscriber Offline
      |
Message Missed
14. What is PSUBSCRIBE?

Subscribe using patterns.

PSUBSCRIBE news:*

Receives:

news:sports
news:tech
news:world
15. Difference between Pub/Sub and Queue?


| Pub/Sub    | Queue           |
| ---------- | --------------- |
| Broadcast  | One worker      |
| No storage | Stored          |
| No retry   | Can retry       |
| Real-time  | Background jobs |



16. Difference between Pub/Sub and Redis Streams?


| Pub/Sub    | Stream              |
| ---------- | ------------------- |
| No storage | Stores messages     |
| No retry   | Retry support       |
| No ACK     | ACK support         |
| Real-time  | Reliable processing |




17. Difference between Pub/Sub and Kafka?

| Pub/Sub     | Apache Kafka   |
| ----------- | -------------- |
| Simple      | Advanced       |
| No storage  | Stores events  |
| No replay   | Replay support |
| Lightweight | Massive scale  |





18. Why is Pub/Sub not suitable for order processing?

Because messages can be lost.

Example:

Order Created

Consumer offline:

Order Lost

Bad for business.

19. Explain a chat application using Pub/Sub.
User A
   |
PUBLISH
   |
chat-room
   |
SUBSCRIBE
   |
User B
User C

Everyone receives the message instantly.

20. Explain live notifications using Pub/Sub.
Backend
   |
PUBLISH
   |
notifications
   |
Frontend

Example:

New Order
New Message
New Comment

Instant update.