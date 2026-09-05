This is a Redis Streams Consumer Group Consumer.

Architecture:

Producer
   │
   ▼
XADD
   │
   ▼
startstream
   │
   ▼
mygroup
 ┌───────────────┐
 │ consumer-1    │
 └───────────────┘
1. Read messages from Consumer Group

const data = await redisClient.xReadGroup(
  "mygroup",
  "consumer-1",
  [
    {
      key: "startstream",
      id: ">"
    }
  ],
  {
    COUNT: 10
  }
);
"mygroup"

Consumer Group name.

startstream
   │
   ▼
mygroup
"consumer-1"

Consumer name.

mygroup
 ├── consumer-1
 ├── consumer-2
 └── consumer-3

Redis tracks which consumer got which message.

id: ">"
id: ">"

Means:

Give me only NEW messages that
 have never been delivered to any 
 consumer in this group.

Example:

1-0 msg1
2-0 msg2
3-0 msg3

Producer adds:

4-0 msg4

Consumer gets:

4-0


COUNT: 10
{
  COUNT: 10
}

Read maximum 10 messages in one batch.

2. No messages check


if (!data) {
  console.log("No Messages");
  return;
}

If stream is empty:

No Messages


3. Loop through streams

for (const stream of data)

A single xReadGroup can read multiple streams.

Example:

[
  {
    name: "startstream",
    messages: [...]
  }
]
4. Loop through messages


for (const msg of stream.messages)

Example message:

{
  id: "1750000000000-0",
  message: {
    data: '{"name":"Jugal"}'
  }
}
5. Parse JSON


const payload = JSON.parse(msg.message.data);

Producer might have stored:

await redisClient.xAdd(
  "startstream",
  "*",
  {
    data: JSON.stringify({
      name: "Jugal",
      age: 22
    })
  }
);

After parsing:

{
  name: "Jugal",
  age: 22
}
6. Print message


console.log("ID:", msg.id);
console.log("Message:", payload);

Output:

ID: 1750000000000-0

Message: { name: 'Jugal', age: 22 }


7. Acknowledge message

await redisClient.xAck(
  "startstream",
  "mygroup",
  msg.id
);
Very important

When Redis delivers a message:

Message
   │
   ▼
Pending Entries List (PEL)

Message becomes pending.

Until:

xAck(...)

is executed.

After ACK:

Pending Entries List
      ↓
Removed
Without ACK
msg1
msg2
msg3

Pending:

msg1
msg2
msg3

Redis assumes they were not fully processed.

With ACK
msg1 ACK
msg2 ACK
msg3 ACK

Pending:

0
8. Check pending messages


const pending = await redisClient.xPending(
  "startstream",
  "mygroup"
);

Shows:

How many messages are delivered but not ACKed?

Example:

{
  pending: 3,
  firstId: "1-0",
  lastId: "3-0"
}

Meaning:

3 messages still waiting for ACK


9. Group information


const groups = await redisClient.xInfoGroups(
  "startstream"
);

Example:

[
  {
    name: "mygroup",
    consumers: 2,
    pending: 5
  }
]

Shows:

Group name

Number of consumers


Pending count


10. Consumer information
const consumers = await redisClient.xInfoConsumers(
  "startstream",
  "mygroup"
);

Example:

[
  {
    name: "consumer-1",
    pending: 2
  },
  {
    name: "consumer-2",
    pending: 3
  }
]

Shows:

Which consumer owns which pending messages

Complete Flow


Producer
   │
   ▼
XADD
   │
   ▼
startstream
   │
   ▼
mygroup
   │
   ▼
consumer-1
   │
   ▼
XREADGROUP
   │
   ▼
Message enters PEL (Pending Entries List)
   │
   ▼
Process Message
   │
   ▼
XACK
   │
   ▼
Removed from PEL
Kafka Comparison
Kafka	Redis Streams
Topic	Stream (startstream)
Consumer Group	mygroup
Consumer	consumer-1
Offset	Stream ID (1750000000000-0)
Commit Offset	XACK
Uncommitted Messages	Pending Entries List (PEL)