| Feature                       | `redis` (`node-redis`)    | `ioredis`              |
| ----------------------------- | ------------------------- | ---------------------- |
| Package                       | `redis`                   | `ioredis`              |
| Official Redis Node.js client | ✅ Yes                     | ❌ No, separate library |
| Connection style              | `client.connect()`        | Automatically connects |
| Pub/Sub                       | ✅                         | ✅                      |
| Redis Streams                 | ✅                         | ✅                      |
| Redis commands                | Excellent                 | Excellent              |
| Cluster support               | ✅                         | ✅ Very mature          |
| Sentinel                      | ✅                         | ✅                      |
| Retry configuration           | Different API             | Very convenient        |
| BullMQ compatibility          | ⚠️ Not the typical choice | ✅ Common choice        |
| Reconnect handling            | Good                      | Very good              |
| Your architecture             | Good                      | **Better fit**         |
