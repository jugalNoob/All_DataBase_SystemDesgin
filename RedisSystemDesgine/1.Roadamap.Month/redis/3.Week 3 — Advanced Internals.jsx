Week 3 — Advanced Internals

This week makes you “advanced backend engineer” level.

Event Loop

Redis uses:

epoll (Linux)
kqueue (BSD/macOS)
multiplexing
Event Loop Idea

1 thread→N connections

That is why Redis handles huge concurrency.



:::::::::::::::::::::::::::::::ppp----::


Memory Management

Learn:

jemalloc
fragmentation
eviction policies
LRU vs LFU
maxmemory
Expiration Engine

Understand:

passive expiration
active expiration
lazy deletion




Streams Internals

Since you already know Kafka and BullMQ, this is important.

Learn:

consumer groups
pending entries list
stream IDs
radix trees
message replay

Compare:

| Feature        | Pub/Sub | Streams |
| -------------- | ------- | ------- |
| Persistent     | No      | Yes     |
| Replay         | No      | Yes     |
| Ack            | No      | Yes     |
| Consumer Group | No      | Yes     |
| Kafka-like     | No      | Yes     |



