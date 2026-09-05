| Question                       | Answer                                                                     |
| ------------------------------ | -------------------------------------------------------------------------- |
| **What is L1 cache?**          | A fast local/in-process cache inside the Node.js application.              |
| **What is L2 cache?**          | A shared cache such as Redis accessible by multiple application instances. |
| **Why use both?**              | L1 is extremely fast; L2 is shared across servers.                         |
| **What happens if L1 misses?** | Check L2 Redis before going to the database.                               |

Request
   │
   ▼
L1 NodeCache
   │
 MISS
   ▼
L2 Redis
   │
 MISS
   ▼
Database

