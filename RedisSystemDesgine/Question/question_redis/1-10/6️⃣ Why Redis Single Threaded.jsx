6️⃣ Why Redis Single Threaded?

Because:

Memory operations are already fast
Avoids thread locks
Predictable latency

Redis uses:

I/O multiplexing
epoll (Linux)
kqueue (Mac)