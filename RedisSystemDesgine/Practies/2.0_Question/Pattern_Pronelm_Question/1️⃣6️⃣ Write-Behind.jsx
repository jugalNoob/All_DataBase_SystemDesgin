| Question                              | Answer                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **What is Write-Behind?**             | Application writes to the cache first and the database is updated asynchronously later.                       |
| **Main advantage?**                   | Very fast writes and ability to batch database updates.                                                       |
| **Main risk?**                        | If the cache/queue fails before persistence, data can potentially be lost unless durable mechanisms are used. |
| **What can be used for reliability?** | Durable queues, Kafka, BullMQ, retry mechanisms, and proper failure handling.                                 |
