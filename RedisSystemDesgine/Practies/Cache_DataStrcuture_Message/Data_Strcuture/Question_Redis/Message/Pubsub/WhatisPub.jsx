Yes, your understanding is mostly correct, especially if you're talking about Redis Pub/Sub.

What is Pub/Sub?

Pub/Sub = Publisher / Subscriber

It is a messaging pattern where:

Publisher
    │
    │ publish message
    ▼
  Channel
    │
    ├──────────► Subscriber 1
    │
    └──────────► Subscriber 2

The publisher does not send
 directly to a specific subscriber. It
  publishes a message to a channel/topic,
  and all currently subscribed consumers receive it.

Is it like Producer/Consumer?

Yes, conceptually:

Producer  →  Message System  →  Consumer
Publisher →  Channel         →  Subscriber

But there is an important difference.

Redis Pub/Sub = send and forget

For example:

publisher.publish(
  "notifications",
  "New user registered"
);

Subscribers receive it:

subscriber.subscribe("notifications");

subscriber.on("message", (channel, message) => {
  console.log(message);
});

If a subscriber is offline when the message is published, Redis Pub/Sub does not normally store that message for the subscriber.

Publisher
   │
   │ "Hello"
   ▼
 Redis Channel
   │
   ├──► Subscriber A ✅ receives
   └──► Subscriber B ❌ offline → message lost

So your phrase:

"without a store, send and forget"

is a good way to remember Redis Pub/Sub.