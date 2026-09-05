1. ROW_NUMBER() → $documentNumber
SQL
SELECT *,
ROW_NUMBER() OVER(
ORDER BY salary
) AS row_num
FROM employees;
MongoDB
db.employees.aggregate([
{
  $setWindowFields: {
    sortBy: { salary: 1 },
    output: {
      row_num: {
        $documentNumber: {}
      }
    }
  }
}
])
Output
Shyam 40000  row_num:1
Ravi  45000  row_num:2
Jugal 50000  row_num:3
Ram   60000  row_num:4
Mohan 70000  row_num:5
Meaning

Assigns sequential numbers.

1
2
3
4
5

No gaps.