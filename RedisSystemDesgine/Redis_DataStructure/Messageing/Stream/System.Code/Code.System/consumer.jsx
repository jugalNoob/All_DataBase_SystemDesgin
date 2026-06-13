await redis.xGroupCreate(
  'emailStream',
  'emailWorkers',
  '$',
  { MKSTREAM: true }
);




You're creating a consumer group, but your consumers are still using xRead().

That's the main issue.

If you create a group:

await redis.xGroupCreate(
  'emailStream',
  'emailWorkers',
  '$',
  { MKSTREAM: true }
);

then consumers should use xReadGroup(), not xRead().

Producer
await redis.xAdd(
  'emailStream',
  '*',
  {
    email: 'user@gmail.com'
  }
);



Create Group (Run Once)
try {
  await redis.xGroupCreate(
    'emailStream',
    'emailWorkers',
    '$',
    { MKSTREAM: true }
  );
} catch (err) {
  console.log('Group already exists');
}



Consumer 1


const messages = await redis.xReadGroup(
  'emailWorkers',
  'worker1',
  [
    {
      key: 'emailStream',
      id: '>'
    }
  ],
  {
    COUNT: 10
  }
);

console.log(messages);




Consumer 2



const messages = await redis.xReadGroup(
  'emailWorkers',
  'worker2',
  [
    {
      key: 'emailStream',
      id: '>'
    }
  ],
  {
    COUNT: 10
  }
);

console.log(messages);



Consumer 3


const messages = await redis.xReadGroup(
  'emailWorkers',
  'worker3',
  [
    {
      key: 'emailStream',
      id: '>'
    }
  ],
  {
    COUNT: 10
  }
);

console.log(messages);


What Redis Does

Suppose stream contains:

Email1
Email2
Email3
Email4
Email5
Email6

Redis distributes:

worker1 -> Email1 Email4

worker2 -> Email2 Email5

worker3 -> Email3 Email6
Process and ACK
for (const stream of messages) {
  for (const msg of stream.messages) {

    console.log(msg.message.email);

    await redis.xAck(
      'emailStream',
      'emailWorkers',
      msg.id
    );
  }
}

Meaning:

Read Message
     |
 Process
     |
  XACK
     |
 Done
Check Pending Messages
const pending = await redis.xPending(
  'emailStream',
  'emailWorkers'
);

console.log(pending);

Meaning:

Show jobs that were read
but not acknowledged.
Stream Length
const totalMessages = await redis.xLen(
  'emailStream'
);

console.log(totalMessages);

Meaning:

How many messages exist in stream?
