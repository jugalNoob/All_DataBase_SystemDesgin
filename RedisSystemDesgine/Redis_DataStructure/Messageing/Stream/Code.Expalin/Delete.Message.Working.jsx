| `XDEL`          | Delete message  


const id1 = await redis.xAdd(
  'mystream',
  '*',
  { user: 'Alice' }
);

const id2 = await redis.xAdd(
  'mystream',
  '*',
  { user: 'Bob' }
);

Delete Bob's message:

await redis.xDel('mystream', id2);
Why Don't We Usually Use XDEL for Job Processing?




XDEL = Delete a message from a Redis Stream

Suppose your stream contains:

ID1 -> Alice login
ID2 -> Bob login
ID3 -> Tom logout
Delete One Message
XDEL mystream ID2

Meaning:

Delete message with ID2

After:

ID1 -> Alice login
ID3 -> Tom logout

Message ID2 is removed.

Node.js Example

Add messages:

const id1 = await redis.xAdd(
  'mystream',
  '*',
  { user: 'Alice' }
);

const id2 = await redis.xAdd(
  'mystream',
  '*',
  { user: 'Bob' }
);

Delete Bob's message:

await redis.xDel('mystream', id2);
Why Don't We Usually Use XDEL for Job Processing?

Normally:

Producer
   |
 XADD
   |
 Stream
   |
 XREADGROUP
   |
 Worker
   |
 XACK

After XACK:

Message is completed

You usually keep the message history.

That's one of the benefits of Streams.

Difference Between XACK and XDEL
Command	Meaning
XACK	Mark message as processed ✅
XDEL	Physically delete message ❌

Example:

Message received
      |
      v
XACK
      |
      v
Message still exists in stream
Message received
      |
      v
XDEL
      |
      v
Message removed from stream
Easy Analogy

Suppose you have a notebook.

Task1
Task2
Task3
XACK
✓ Task1 Completed

Task still exists in notebook.

XDEL
Erase Task1 completely

Task disappears.

Interview Answer

XDEL deletes one or more messages from a Redis Stream by their message IDs. Unlike XACK, which only marks a message as processed, XDEL removes the message from the stream history.