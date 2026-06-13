. Producer

Producer adds events/messages.

await redis.xAdd(
  'orders',
  '*',
  {
    user: 'Alice',
    action: 'login'
  }
);

Architecture:

Producer
   |
 XADD
   |
   v
Orders Stream

ID1 -> Alice login