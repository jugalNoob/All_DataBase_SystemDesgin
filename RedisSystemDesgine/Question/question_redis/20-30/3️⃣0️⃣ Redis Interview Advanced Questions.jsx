3️⃣0️⃣ Redis Interview Advanced Questions
Q: Why Redis uses SDS?

Dynamic strings:

O(1) length lookup
Binary safe
Efficient append


Q: What is Redis I/O Multiplexing?

Single thread handles many sockets using:

epoll
select
kqueue


Q: Difference Between Pub/Sub and Streams?

| Pub/Sub         | Streams        |
| --------------- | -------------- |
| No persistence  | Persistent     |
| Fire-and-forget | Replay support |
| No ACK          | ACK supported  |



