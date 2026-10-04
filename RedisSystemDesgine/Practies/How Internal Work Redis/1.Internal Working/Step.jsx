Redis looks simple from outside, but internally it’s a carefully designed in-memory data engine + event loop + storage system hybrid. Let’s break it step by step like a system design interview answer.

🧠 What is Redis internally?

Redis is an in-memory key-value database that works mainly on:

RAM (primary storage)
Single-threaded event loop
Efficient data structures (not just simple key-value map)
Optional disk persistence