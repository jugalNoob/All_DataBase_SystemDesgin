1. Backpressure

Backpressure means:

“Producer is sending data faster than consumer can handle.”

Real-Life Example

Imagine:

Water Pipe
Water coming too fast
Bucket filling slowly

Eventually:

Overflow

Same happens in servers.

Backend Example

Suppose:

API → Kafka → Consumer → MongoDB

Traffic:

100,000 messages/minute

But MongoDB can only write:

20,000 writes/minute

Then:

queue grows
memory increases
system crashes

This is backpressure problem.

