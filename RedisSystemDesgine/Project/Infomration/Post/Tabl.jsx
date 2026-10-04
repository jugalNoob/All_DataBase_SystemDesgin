| Feature                     | Write-Through | Write-Behind          |
| --------------------------- | ------------- | --------------------- |
| API waits for DB            | Yes           | No                    |
| MongoDB updated immediately | Yes           | No                    |
| API response                | Slower        | Faster                |
| Data durability             | Better        | More complex          |
| Queue required              | Usually no    | Yes                   |
| Background worker           | No            | Yes                   |
| Risk of lost queued data    | Lower         | Higher                |
| Good for                    | Consistency   | High write throughput |
