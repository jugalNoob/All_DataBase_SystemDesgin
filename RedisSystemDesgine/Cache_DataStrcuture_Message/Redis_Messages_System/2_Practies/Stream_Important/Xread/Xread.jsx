const data = await redisClient.xRead(
  [
    {
      key: "startstream",
      id: "0"
    }
  ],
  {
    COUNT: 10
  }
);


id: "0"

Start reading from the beginning of the stream.

Example stream:

1710000000000-0  msg1
1710000000001-0  msg2
1710000000002-0  msg3
1710000000003-0  msg4
...

Using:

id: "0"

means:

"Give me entries after stream ID 0, effectively starting from the oldest messages."

COUNT: 10
{
  COUNT: 10
}

means:

Return at most 10 stream entries in 
this read operation.

Example:

If the stream contains 100 messages:


msg1
msg2
...
msg100

You'll get only the first 10 messages in this call.