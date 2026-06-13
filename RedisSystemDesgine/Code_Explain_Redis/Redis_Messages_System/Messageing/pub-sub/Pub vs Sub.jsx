| Feature                      | Pub/Sub | Queue                |
| ---------------------------- | ------- | -------------------- |
| One message → many consumers | ✅       | ❌                    |
| One message → one worker     | ❌       | ✅                    |
| Message persistence          | ❌       | ✅ (depends on queue) |
| Retry failed jobs            | ❌       | ✅                    |
| Background jobs              | ❌       | ✅                    |
| Chat/Live notification       | ✅       | ⚠️                   |
