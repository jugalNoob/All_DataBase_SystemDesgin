🔄 2. Single Threaded Event Loop (VERY IMPORTANT)

Redis uses one main thread for execution.

Why?

Because:

No locks needed
No race conditions
Extremely fast memory operations
Internally:

It uses an event loop (like Node.js):

while (true) {
    - check client requests
    - process command
    - send response
}


👉 Networking is handled using epoll (Linux) / kqueue (Mac)