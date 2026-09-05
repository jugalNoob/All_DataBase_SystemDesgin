This code creates a Redis Stream Consumer Group.

import redisClient from '../../../config/redis.js';

async function createGroup() {
  try {
    await redisClient.xGroupCreate(
      "startstream",
      "mygroup",
      "0",
      {
        MKSTREAM: true
      }
    );

    console.log("Group Created");

  } catch (err) {

    if (err.message.includes("BUSYGROUP")) {
      console.log("Group Already Exists");
    } else {
      console.log(err);
    }

  }
}

createGroup();
What is a Consumer Group?

Without a group:

Producer
   ↓
Redis Stream
   ↓
Consumer A
   ↓
Consumer B

Both consumers can read the same messages.

With a group:

Producer
   ↓
startstream
   ↓
mygroup
 ┌─────┴─────┐
Consumer1  Consumer2

Redis distributes messages among consumers in the group.


xGroupCreate Syntax
xGroupCreate(
  streamKey,
  groupName,
  startId,
  options
)

Your code:




What is a Consumer Group?

Without a group:

Producer
   ↓
Redis Stream
   ↓
Consumer A
   ↓
Consumer B

Both consumers can read the same messages.

With a group:

Producer
   ↓
startstream
   ↓
mygroup
 ┌─────┴─────┐
Consumer1  Consumer2

Redis distributes messages among consumers in the group.

xGroupCreate Syntax
xGroupCreate(
  streamKey,
  groupName,
  startId,
  options
)

Your code:

await redisClient.xGroupCreate(
  "startstream",
  "mygroup",
  "0",
  {
    MKSTREAM: true
  }
);
Parameter 1: "startstream"
"startstream"

Stream name.

Example:

await redisClient.xAdd(
  "startstream",
  "*",
  {
    name: "jugal"
  }
);

Messages are stored in this stream.

Parameter 2: "mygroup"
"mygroup"

Consumer group name.

Think of it like:

Kafka Topic
   ↓
Consumer Group

Redis equivalent:

startstream
   ↓
mygroup
Parameter 3: "0"
"0"

Start consuming from the beginning of the stream.

Suppose stream contains:

1-0 msg1
2-0 msg2
3-0 msg3

Group starts tracking from ID 0.

When consumers read:

XREADGROUP

they can receive old messages from the beginning.

Difference between "0" and "$"
"0"
await redisClient.xGroupCreate(
  "startstream",
  "mygroup",
  "0"
);

Read all existing messages.

msg1
msg2
msg3

Consumer can get them.

"$"
await redisClient.xGroupCreate(
  "startstream",
  "mygroup",
  "$"
);

Ignore old messages.

Only messages added after group creation are delivered.

Parameter 4: MKSTREAM: true
{
  MKSTREAM: true
}

Normally:

XGROUP CREATE startstream mygroup 0

fails if the stream doesn't exist.

Error:

ERR The XGROUP subcommand requires the key to exist

With:

MKSTREAM: true

Redis automatically creates an empty stream.

Equivalent:

Create stream if not exists
Create consumer group
Why catch BUSYGROUP?

If you run:

createGroup();

again:

Redis throws:

BUSYGROUP Consumer Group name already exists

Your code handles it:

if (err.message.includes("BUSYGROUP")) {
  console.log("Group Already Exists");
}

Output:

Group Already Exists

instead of crashing.