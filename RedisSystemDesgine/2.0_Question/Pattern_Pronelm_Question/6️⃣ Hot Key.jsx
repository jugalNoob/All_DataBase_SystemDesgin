| Question                 | Answer                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **What is a Hot Key?**   | A single cache key receives an extremely large number of requests.                                          |
| **Example?**             | `product:iphone` receives millions of requests while other keys receive very little traffic.                |
| **Why is it dangerous?** | One Redis node or shard can become overloaded even though the overall Redis cluster has available capacity. |
| **Solutions?**           | Replicate the hot value, local L1 cache, request coalescing, and distribute reads.                          |


Millions of requests
        │
        ▼
product:iphone
        │
        ▼
One Redis shard
        │
        💥