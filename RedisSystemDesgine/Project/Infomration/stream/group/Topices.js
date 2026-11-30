Yes. Let's build a production-style Redis Stream Consumer Group with:

XADD → producer
XGROUP CREATE → create group
XREADGROUP → consume
Pending messages → messages delivered but not acknowledged
XACK → acknowledge successful processing
Retry → process failed pending messages again
DLQ → after max retries, move failed messages to another stream

We'll use ioredis + Node.js.