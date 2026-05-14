1️⃣ Date Operators


| Operator      | Description              | Example                                                   |
| ------------- | ------------------------ | --------------------------------------------------------- |
| `$year`       | Extracts year            | `{ $expr: { $eq: [{ $year: "$eventDate" }, 2024] } }`     |
| `$month`      | Extracts month           | `{ $expr: { $eq: [{ $month: "$eventDate" }, 3] } }`       |
| `$dayOfMonth` | Day of month             | `{ $expr: { $eq: [{ $dayOfMonth: "$eventDate" }, 15] } }` |
| `$dayOfWeek`  | 1 = Sunday, 7 = Saturday | `{ $expr: { $eq: [{ $dayOfWeek: "$eventDate" }, 1] } }`   |
| `$dayOfYear`  | Day count from Jan 1st   | `{ $expr: { $eq: [{ $dayOfYear: "$eventDate" }, 100] } }` |
| `$week`       | Week of the year         | `{ $expr: { $eq: [{ $week: "$eventDate" }, 12] } }`       |
