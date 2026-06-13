| Question                                             | Answer                                       |
| ---------------------------------------------------- | -------------------------------------------- |
| Can multiple subscribers listen to the same channel? | ✅ Yes                                        |
| Can multiple publishers publish to the same channel? | ✅ Yes                                        |
| Does Redis store Pub/Sub messages?                   | ❌ No                                         |
| What happens if subscriber is offline?               | Message is lost                              |
| Is Pub/Sub a queue?                                  | ❌ No                                         |
| Is Pub/Sub synchronous?                              | ❌ No, event-driven                           |
| Can Redis Pub/Sub guarantee delivery?                | ❌ No                                         |
| Best use case?                                       | Real-time notifications and chat             |
| When not to use it?                                  | When message durability/retry is required    |
| Kafka or Redis Pub/Sub for order processing?         | Usually Kafka because messages are persisted |
