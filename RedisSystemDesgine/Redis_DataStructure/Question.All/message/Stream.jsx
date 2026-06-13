Redis Stream Interview Questions & Simple Answers
1. What is Redis Stream?

A reliable messaging system that stores messages and supports retries.

2. Why were Streams introduced when Lists already exist?

Lists cannot:

Retry
ACK
Consumer Groups

Streams can.

3. What does XADD do?

Adds a message.

await redis.xAdd(...)

Producer command.

4. What does XRANGE do?

Shows messages in the stream.

await redis.xRange(...)

Like:

console.log(messages);
5. Difference between XRANGE and LRANGE?
LRANGE	XRANGE
List data	Stream data
Redis List	Redis Stream
6. What does XLEN do?

Returns total messages.

await redis.xLen('orders');

Similar to:

array.length
7. What is a Stream Entry?

One message inside the stream.

ID1 -> Order Created
8. What is a Stream Message ID?

Unique ID of a message.

1750000001-0
9. Can Redis Streams store history?

✅ Yes

Messages remain stored.

10. Can messages be replayed?

✅ Yes

Consumers can read old messages again.

11. What does XREAD do?

Reads messages.

await redis.xRead(...)

Consumer command.

12. Does XREAD remove messages?

❌ No

Message stays in stream.

13. Difference between XREAD and LPOP?
XREAD	LPOP
Read only	Removes item
Stream keeps data	Data removed
14. Why does Redis Stream keep messages after reading?

To support:

Replay
Retry
History
15. What does COUNT mean in XREAD?
COUNT: 10

Means:

Read up to 10 messages
16. What is a Consumer Group?

A team of consumers.

worker1
worker2
worker3
17. Why do we need XGROUP CREATE?

To create a consumer group that can share work.

18. Why not use multiple XREAD consumers?

All consumers may read the same messages.

Duplicates occur.

19. What does XREADGROUP do?

Reads messages as a member of a consumer group.

20. Difference between XREAD and XREADGROUP?
XREAD	XREADGROUP
Simple read	Group read
No tracking	Tracks consumers
No ACK	ACK support
21. How does Redis distribute messages among consumers?

Using consumer groups.

worker1 -> Order1

worker2 -> Order2

worker3 -> Order3
22. Can the same message be delivered to multiple consumers in a group?

❌ No

One message → One consumer.

23. What does id: '>' mean?
Give me new messages
24. How do consumer groups help with scaling?

More workers can process messages in parallel.

25. What is XACK?

Marks a message as successfully processed.

Job Done
26. Why is XACK important?

Without XACK, Redis thinks the job may have failed.

27. What happens if a worker crashes before XACK?

Message becomes pending.

28. What does XPENDING show?

Shows unacknowledged messages.

29. What is a Pending Message?

A message delivered to a consumer but not acknowledged.

30. Difference between XACK and XDEL?
XACK	XDEL
Mark done	Delete message
Message stays	Message removed
Easy Memory
Pub/Sub
=
Real-Time Messaging

PUBLISH
SUBSCRIBE
Stream
=
Reliable Messaging

XADD
XREADGROUP
XACK
XPENDING