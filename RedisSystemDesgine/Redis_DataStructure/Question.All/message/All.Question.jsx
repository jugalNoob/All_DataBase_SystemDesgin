Redis Pub/Sub Interview Questions
Basic
What is Redis Pub/Sub?
What is a Publisher?
What is a Subscriber?
What is a Channel?
What does PUBLISH do?
What does SUBSCRIBE do?
Can multiple subscribers listen to the same channel?
Can multiple publishers publish to the same channel?
Does Redis Pub/Sub store messages?
What happens if no subscriber is listening?




Intermediate
Why is Redis Pub/Sub considered real-time messaging?
Can Pub/Sub replay old messages?
What happens if a subscriber is offline?
What is PSUBSCRIBE?
Difference between Pub/Sub and Queue?
Difference between Pub/Sub and Redis Streams?
Difference between Pub/Sub and Kafka?
Why is Pub/Sub not suitable for order processing?
Explain a chat application using Pub/Sub.
Explain live notifications using Pub/Sub.
Redis Stream Interview Questions






Basic
What is Redis Stream?
Why were Streams introduced when Lists already exist?
What does XADD do?
What does XRANGE do?
Difference between XRANGE and LRANGE?
What does XLEN do?
What is a Stream Entry?
What is a Stream Message ID?
Can Redis Streams store history?
Can messages be replayed?
Consumer Questions
What does XREAD do?
Does XREAD remove messages?
Difference between XREAD and LPOP?
Why does Redis Stream keep messages after reading?
What does COUNT mean in XREAD?
Consumer Group Questions
What is a Consumer Group?
Why do we need XGROUP CREATE?
Why not use multiple XREAD consumers?
What does XREADGROUP do?
Difference between XREAD and XREADGROUP?
How does Redis distribute messages among consumers?
Can the same message be delivered to multiple consumers in a group?
What does id: '>' mean in XREADGROUP?
How do consumer groups help with scaling?
Explain message ownership in Redis Streams.
Reliability Questions
What does XACK do?
Why is XACK important?
What happens if a worker crashes before XACK?
What does XPENDING show?
How do retries work in Redis Streams?
What is a Pending Message?
How can another consumer process a pending message?
What happens if you never send XACK?
Advanced Questions
What does XDEL do?
Difference between XACK and XDEL?
Difference between Redis Streams and Redis Lists?
Difference between Redis Streams and Pub/Sub?
Difference between Redis Streams and Kafka?
When would you choose Streams instead of Kafka?
Design an order-processing system using Streams.
Design an email queue using Streams.
Design a payment processing pipeline using Streams.
How would you scale Streams with 10 consumers?
How would you handle failed messages?
How would you monitor stream backlog?
Most Asked Comparison Questions
Redis List vs Pub/Sub
Redis List vs Stream
Pub/Sub vs Stream
Stream vs Kafka
BullMQ vs Redis List
BullMQ vs Redis Stream
When would you use Pub/Sub instead of Stream?
Why can Streams retry but Pub/Sub cannot?
Why is Stream more reliable than List?
Which Redis messaging system would you choose for:
Chat App?
Email Queue?
Order Processing?
Real-Time Notifications?
Payment Events?
Microservices Communication?
Senior-Level Favorite

You need to build an e-commerce system with:

Order Created
Payment Success
Send Email
Update Inventory
Retry on Failure
Multiple Workers

Which would you choose: Redis List, Pub/Sub, Stream, BullMQ, or Kafka? Explain the architecture and trade-offs.