| Question                    | Answer                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| **What is Cache Eviction?** | Removing cached data when Redis reaches its memory limit or according to configured policies. |
| **Why is it needed?**       | Redis memory is finite.                                                                       |
| **Common Redis policies?**  | `allkeys-lru`, `allkeys-lfu`, `volatile-lru`, `volatile-ttl`, `noeviction`, etc.              |
| **What is LRU?**            | Least Recently Used — remove data that hasn't been accessed recently.                         |
| **What is LFU?**            | Least Frequently Used — remove data accessed least often.                                     |
