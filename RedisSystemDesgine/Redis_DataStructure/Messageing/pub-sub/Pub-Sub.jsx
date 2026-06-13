1. Redis Pub/Sub

Pub/Sub means:

..Publisher sends message
..Subscribers instantly receive it

Redis acts like:

..radio station

..live TV broadcast

If nobody listens → message disappears.



Pub/Sub Architecture
Publisher
    |
    v
 Redis Channel
   /   \
  v     v
Sub1   Sub2

All subscribers receive same message.



Step-by-Step Pub/Sub Flow

Step 1: Subscriber listens

Terminal 1:

SUBSCRIBE news

Now waiting for messages.


Step 2: Publisher sends message

Terminal 2:

PUBLISH news "Breaking News"



Step 3: Subscriber receives instantly

Terminal 1 output:

"message"
"news"
"Breaking News"



Important Pub/Sub Behavior
If subscriber offline

Message is LOST.

Example:

Publisher -> Redis -> Nobody subscribed

Message disappears forever.

Redis does NOT save it.


::::::::::::::::::::::::::::::::::::::::
Real World Pub/Sub Usage

Used for:

live chat
live notifications
websocket broadcasting
multiplayer games
stock market live updates


Node.js Pub/Sub Example

Publisher:

const redis = require('redis');

const pub = redis.createClient();

pub.publish('chat', 'Hello users');

Subscriber:

const redis = require('redis');

const sub = redis.createClient();

sub.subscribe('chat');

sub.on('message', (channel, msg) => {
   console.log(msg);
});



| Feature                  | Result |
| ------------------------ | ------ |
| Fast                     | Yes    |
| Persistent               | No     |
| Reliable Queue           | No     |
| Replay Old Messages      | No     |
| Offline Consumer Support | No     |
