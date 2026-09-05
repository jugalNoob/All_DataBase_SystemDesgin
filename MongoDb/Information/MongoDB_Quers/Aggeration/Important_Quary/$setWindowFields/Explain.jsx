partitionBy → divide data into groups
sortBy → define order
output → calculate rank, lag, lead, sum, avg, count, etc.

| SQL          | MongoDB              |
| ------------ | -------------------- |
| PARTITION BY | `partitionBy`        |
| ORDER BY     | `sortBy`             |
| ROW_NUMBER() | `$documentNumber`    |
| RANK()       | `$rank`              |
| DENSE_RANK() | `$denseRank`         |
| LAG()        | `$shift: { by: -1 }` |
| LEAD()       | `$shift: { by: 1 }`  |
