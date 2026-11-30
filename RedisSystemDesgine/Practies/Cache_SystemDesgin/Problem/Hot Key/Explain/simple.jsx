35. Hot Key Problem

Suppose:

product:iphone

becomes extremely popular.

Millions of requests:

       1 million requests
              |
              v
       product:iphone
              |
              v
        Redis Node A 🔥

Even though you have:

Node A
Node B
Node C
Node D

the hot key may map to only one primary.

This is a hot key problem.

Solutions can include:

Local L1 cache
Key replication/duplication for very hot read-only data
Request coalescing
Better traffic distribution
CDN for suitable data
Adjusting architecture around the hot object