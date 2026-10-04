🟢 Basic Questions

1. What is Pub/Sub?
Pub/Sub means Publisher/Subscriber, a messaging pattern where publishers send messages to a topic/channel and subscribers receive them.

2. What does Publisher mean?
A Publisher is the component that sends/publishes a message to a topic or channel.

3. What does Subscriber mean?
A Subscriber is the component that listens to a topic/channel and receives messages.

4. What is a Topic/Channel?
A Topic/Channel is a named place where publishers send messages and subscribers listen for them.

5. How does Pub/Sub work?
Publisher → Topic/Channel → Subscribers. The publisher sends a message, and active subscribers receive it.

6. What is Messaging?
Messaging is a way for different services or components to communicate by sending data/messages to each other.

7. Is Pub/Sub synchronous or asynchronous?
Pub/Sub is generally asynchronous, because the publisher doesn't need to wait for subscribers to finish processing.

8. Why use Pub/Sub instead of direct API calls?
It provides loose coupling and asynchronous communication, so services don't need to directly depend on each other.

🟡 Important Practical Questions

9. What happens when one publisher sends a message?
The message is published to a topic/channel, and all active subscribers listening to it can receive the message.

10. Does the same message go to all subscribers?
Yes. In typical Pub/Sub, the same message is broadcast to all active subscribers of that topic/channel.

11. What happens if a subscriber is offline?
In Redis Pub/Sub, the offline subscriber misses the message because the message is not stored for later delivery.

12. Can Pub/Sub store messages?
Basic Redis Pub/Sub does not persist messages. For persistence, use systems such as Kafka or Redis Streams.

13. What happens if a subscriber crashes while processing a message?
With basic Redis Pub/Sub, the message is not automatically retried, so the processing can be lost.

14. Can we retry a lost message?
Not with basic Redis Pub/Sub. For reliable retries, use a queue, Redis Streams, Kafka, or another durable messaging system.

15. How do you handle message failures?
Use acknowledgments, retries, dead-letter queues, and persistent messaging when reliability is required.

16. Can multiple subscribers listen to the same topic?
Yes. Multiple subscribers can subscribe to the same topic/channel, and each active subscriber receives the published message.