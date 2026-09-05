Yes — if you're talking about Pub/Sub, 
your idea is correct.

One topic/channel → multiple subscribers

Suppose you have one channel:

             "user.created"
                    │
             Publisher
                    │
             Message
                    │
        ┌───────────┼───────────┐
        ↓           ↓           ↓
    Subscriber 1 Subscriber 2 Subscriber 3
       Email       Analytics    Notification

If the publisher sends:

publisher.publish(
  "user.created",
  JSON.stringify({
    userId: 101,
    name: "Jugal"
  })
);

Then all subscribers currently subscribed to user.created receive that same message:

user.created
     │
     ├──► Sub 1 → Email
     │
     ├──► Sub 2 → Analytics
     │
     └──► Sub 3 → Notification
Important: it's not distributed between subscribers

This is the key difference.

Pub/Sub:

Message
  ↓
Sub 1 ✅
Sub 2 ✅
Sub 3 ✅

Every subscriber gets a copy.

1 message → all active subscribers receive the same message.


::: ::::::::: ::::::::

Q what happend is message lost in sub ?


If you're asking “What happens if a message is lost while using Pub/Sub?”, then:

Redis Pub/Sub

If the subscriber is offline/disconnected when the publisher sends the message:

Publisher
   ↓
Redis Pub/Sub
   ↓
Subscriber ❌ offline

The message is lost. Redis Pub/Sub does not keep it for that subscriber.

So:

Redis Pub/Sub = send and forget. No subscriber → message is lost.


