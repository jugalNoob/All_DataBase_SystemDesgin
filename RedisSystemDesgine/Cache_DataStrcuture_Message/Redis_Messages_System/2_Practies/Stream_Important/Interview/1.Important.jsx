| Symbol | Used In         | Meaning                       |
| ------ | --------------- | ----------------------------- |
| `"0"`  | `XGROUP CREATE` | Read from beginning of stream |
| `"$"`  | `XGROUP CREATE` | Start from latest message     |
| `"*"`  | `XADD`          | Auto-generate Stream ID       |


Easy way to remember
"0"  → old + new messages
"$"  → only future messages
"*"  → Redis generates ID automatically

Kafka comparison:

"0"  ≈ Consume from earliest offset
"$"  ≈ Consume from latest offset
"*"  ≈ Kafka auto-assigns offset when producing


When you create a consumer group:

await redisClient.xGroupCreate(
  "startstream",
  "mygroup",
  "0",
  { MKSTREAM: true }
);

The third parameter ("0", "$", etc.) is the starting Stream ID for the consumer group.

"0"
xGroupCreate(
  "startstream",
  "mygroup",
  "0"
)

Means:

Start from the beginning of the stream.

Example:

Stream already contains:

1-0  msg1
2-0  msg2
3-0  msg3

After creating the group with "0":

Consumer can receive:
msg1
msg2
msg3

Old messages are available.

"$"
xGroupCreate(
  "startstream",
  "mygroup",
  "$"
)

Means:

Start at the latest message currently in the stream.

Example:

Stream already contains:

1-0  msg1
2-0  msg2
3-0  msg3

Create group with "$":

Ignore msg1
Ignore msg2
Ignore msg3

Only new messages added later will be delivered.

If producer adds:

4-0 msg4
5-0 msg5

Consumer receives:

msg4
msg5


What is *?

* is not used in XGROUP CREATE.

It is used in XADD.

Example:

await redisClient.xAdd(
  "startstream",
  "*",
  {
    name: "Jugal"
  }
);

* means:

Redis, generate the Stream ID automatically.

Redis creates something like:

1750312345678-0