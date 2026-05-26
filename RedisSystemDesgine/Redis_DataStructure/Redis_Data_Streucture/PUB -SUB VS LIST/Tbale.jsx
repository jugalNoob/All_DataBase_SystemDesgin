| Feature                    | Pub/Sub                    | List                         | Stream               |
| -------------------------- | -------------------------- | ---------------------------- | -------------------- |
| Primary Purpose            | Real-time broadcast        | Task queue                   | Event streaming      |
| Message Storage            | ❌ No                       | ✅ Yes                        | ✅ Yes                |
| Persistence                | ❌ No                       | ✅ Temporary until consumed   | ✅ Strong persistence |
| Offline Consumer Support   | ❌ No                       | ✅ Yes                        | ✅ Yes                |
| Message Replay             | ❌ Impossible               | ⚠️ Very limited              | ✅ Full replay        |
| Message History            | ❌ None                     | ⚠️ Queue only                | ✅ Full event log     |
| Consumer Groups            | ❌ No                       | ❌ No native support          | ✅ Yes                |
| Acknowledgement (ACK)      | ❌ No                       | ❌ No                         | ✅ Yes                |
| Retry Failed Messages      | ❌ No                       | ⚠️ Manual                    | ✅ Built-in possible  |
| Pending Message Tracking   | ❌ No                       | ❌ No                         | ✅ Yes                |
| Multiple Consumers         | ✅ All receive same message | ⚠️ One consumer gets message | ✅ Distributed groups |
| Load Balancing             | ❌ No                       | ✅ Basic                      | ✅ Advanced           |
| Fan-out/Broadcast          | ✅ Excellent                | ❌ Poor                       | ✅ Good               |
| Ordering Guarantee         | ⚠️ Weak                    | ✅ FIFO                       | ✅ Strong ordered IDs |
| Unique Message ID          | ❌ No                       | ❌ No                         | ✅ Auto-generated     |
| Blocking Reads             | ❌ No                       | ✅ BLPOP                      | ✅ XREAD BLOCK        |
| Event Log Support          | ❌ No                       | ❌ No                         | ✅ Yes                |
| Distributed Worker Support | ⚠️ Weak                    | ✅ Moderate                   | ✅ Excellent          |
| Delivery Guarantee         | ❌ At-most-once             | ⚠️ At-most-once              | ✅ At-least-once      |
| Reliability                | ❌ Low                      | ✅ Medium                     | ✅ High               |
| Fault Tolerance            | ❌ Weak                     | ⚠️ Medium                    | ✅ Better             |
| Scalability                | ✅ High                     | ✅ High                       | ✅ Very High          |
| Memory Usage               | Very low                   | Low                          | Medium               |
| Throughput                 | Extremely high             | Very high                    | High                 |
| Latency                    | Ultra low                  | Low                          | Low                  |
| Best For                   | Live updates               | Background jobs              | Event-driven systems |
| Similar Technology         | WebSocket broadcast        | Queue system                 | Apache Kafka lite    |
| Message Retention          | ❌ None                     | Until popped                 | Configurable         |
| Stream Position Tracking   | ❌ No                       | ❌ No                         | ✅ Yes                |
| Message Claiming           | ❌ No                       | ❌ No                         | ✅ XCLAIM             |
| Dead Letter Queue Support  | ❌ No                       | ⚠️ Manual                    | ✅ Possible           |
| Consumer Recovery          | ❌ Impossible               | ⚠️ Manual                    | ✅ Supported          |
| Microservices Friendly     | ⚠️ Limited                 | ✅ Moderate                   | ✅ Excellent          |
| Audit/Event Sourcing       | ❌ No                       | ❌ Weak                       | ✅ Excellent          |
| Analytics Pipelines        | ❌ No                       | ⚠️ Limited                   | ✅ Excellent          |
| Real-time Notifications    | ✅ Excellent                | ⚠️ Overkill                  | ✅ Good               |
| Chat System                | ✅ Excellent                | ⚠️ Weak                      | ✅ Good               |
| Email Queue                | ❌ Bad choice               | ✅ Good                       | ✅ Better             |
| Payment Processing         | ❌ Dangerous                | ✅ Good                       | ✅ Best               |
| Order Processing           | ❌ Dangerous                | ✅ Good                       | ✅ Best               |
| IoT Event Streaming        | ❌ Weak                     | ❌ Weak                       | ✅ Excellent          |
| BullMQ Usage               | ❌ No                       | ✅ Internally used            | ✅ Modern versions    |
| Crash Recovery             | ❌ No                       | ⚠️ Partial                   | ✅ Strong             |
| Exactly Once Delivery      | ❌ No                       | ❌ No                         | ⚠️ Complex/manual    |
| Horizontal Scaling         | ⚠️ Limited                 | ✅ Moderate                   | ✅ Strong             |
| Monitoring Support         | Weak                       | Moderate                     | Strong               |
| Complexity                 | Simple                     | Medium                       | Advanced             |
| Production Reliability     | Low                        | Medium                       | High                 |

| Feature         | Pub/Sub      | List    | Stream          |
| --------------- | ------------ | ------- | --------------- |
| Persistent      | No           | Yes     | Yes             |
| Replay          | No           | Limited | Yes             |
| Consumer Groups | No           | No      | Yes             |
| Reliable        | No           | Medium  | High            |
| Best For        | Live updates | Queues  | Event streaming |
