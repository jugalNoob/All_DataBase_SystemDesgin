🚀 When OVER() becomes powerful

You can extend it:

1. Partition (group-wise average)
AVG(age) OVER(PARTITION BY department)
2. Ranking
ROW_NUMBER() OVER(ORDER BY age DESC)
3. Running total
SUM(age) OVER(ORDER BY id)