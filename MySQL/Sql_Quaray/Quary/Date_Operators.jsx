| MongoDB Operator | SQL Equivalent (PostgreSQL)                      | Example SQL                                                       |
| ---------------- | ------------------------------------------------ | ----------------------------------------------------------------- |
| `$year`          | `EXTRACT(YEAR FROM column)`                      | `SELECT * FROM events WHERE EXTRACT(YEAR FROM eventDate) = 2024;` |
| `$month`         | `EXTRACT(MONTH FROM column)`                     | `SELECT * FROM events WHERE EXTRACT(MONTH FROM eventDate) = 3;`   |
| `$dayOfMonth`    | `EXTRACT(DAY FROM column)`                       | `SELECT * FROM events WHERE EXTRACT(DAY FROM eventDate) = 15;`    |
| `$dayOfWeek`     | `EXTRACT(DOW FROM column)` (0=Sunday…6=Saturday) | `SELECT * FROM events WHERE EXTRACT(DOW FROM eventDate) = 0;`     |
| `$dayOfYear`     | `EXTRACT(DOY FROM column)`                       | `SELECT * FROM events WHERE EXTRACT(DOY FROM eventDate) = 100;`   |
| `$week`          | `EXTRACT(WEEK FROM column)`                      | `SELECT * FROM events WHERE EXTRACT(WEEK FROM eventDate) = 12;`   |


Step-by-Step Mapping
$year → EXTRACT(YEAR FROM …)
Extracts the year part of a date.
$month → EXTRACT(MONTH FROM …)
Extracts the month (1–12).
$dayOfMonth → EXTRACT(DAY FROM …)
Extracts day of the month (1–31).
$dayOfWeek → EXTRACT(DOW FROM …)`
Returns 0=Sunday, 1=Monday, … 6=Saturday.

Note: MongoDB uses 1=Sunday … 7=Saturday, so adjust if needed:

SELECT * FROM events WHERE EXTRACT(DOW FROM eventDate) + 1 = 1; -- Sunday

$dayOfYear → EXTRACT(DOY FROM …)
Returns the day number from Jan 1 (1–365/366).
$week → EXTRACT(WEEK FROM …)
Returns ISO week number (1–53).
Nested Example

MongoDB:

{
  $expr: {
    $and: [
      { $eq: [{ $year: "$eventDate" }, 2024] },
      { $eq: [{ $month: "$eventDate" }, 3] }
    ]
  }
}


SQL Equivalent:

SELECT * FROM events
WHERE EXTRACT(YEAR FROM eventDate) = 2024
  AND EXTRACT(MONTH FROM eventDate) = 3;
