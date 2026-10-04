
Meaning:

0 9 * * *
| |
| └── 9 AM
└──── Minute 0

Runs daily at:

09:00 AM
09:00 AM next day
09:00 AM next day


| Requirement                   | Solution               |
| ----------------------------- | ---------------------- |
| Run immediately after startup | `setImmediate()`       |
| Run once after delay          | `setTimeout()`         |
| Run every N seconds/minutes   | `setInterval()`        |
| Run at 9 AM every day         | Cron job (`node-cron`) |
