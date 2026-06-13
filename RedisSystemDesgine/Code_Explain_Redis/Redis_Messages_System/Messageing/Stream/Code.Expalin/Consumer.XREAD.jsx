
Yes ✅

XREAD is a consumer read command.

Think of it like:

Producer  ---> XADD ---> Redis Stream

Consumer  ---> XREAD ---> Read Messages



// Read all messages from consumer message  read
const messages = await client.xRead(
    [{ key: 'mystream', id: '0' }],
    { COUNT: 10 }
);
console.log(messages);


Producer
await redis.xAdd(
  'mystream',
  '*',
  {
    user: 'Alice',
    action: 'login'
  }
);

Stream:

ID1 -> Alice login
ID2 -> Bob login
ID3 -> Tom logout
Consumer
const messages = await redis.xRead(
  [{ key: 'mystream', id: '0' }],
  { COUNT: 10 }
);

console.log(messages);

Output (simplified):

[
  {
    name: 'mystream',
    messages: [
      {
        id: '1750000001-0',
        message: {
          user: 'Alice',
          action: 'login'
        }
      }
    ]
  }
]


What does id: '0' mean?


[{ key: 'mystream', id: '0' }]

Means:

Read from the beginning of the stream
ID1 -> Alice login
ID2 -> Bob login
ID3 -> Tom logout
 ^
 Start here

What does COUNT: 10 mean?


{ COUNT: 10 }

Means:

Give me up to 10 messages

If the stream has:

ID1
ID2
ID3
ID4
ID5

You'll get all 5.

If it has 100 messages:

ID1 ... ID100

You'll get only the first 10.