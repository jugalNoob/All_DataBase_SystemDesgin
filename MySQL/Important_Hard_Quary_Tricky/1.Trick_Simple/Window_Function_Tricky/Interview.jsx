ROW_NUMBER()

ROW_NUMBER() OVER (ORDER BY age DESC)

Result:

A -> 1
B -> 2
C -> 3
D -> 4

RANK()

RANK() OVER (ORDER BY age DESC)

Result:

A -> 1
B -> 2
C -> 2
D -> 4

Rank 3 is skipped.

DENSE_RANK()

DENSE_RANK() OVER (ORDER BY age DESC)

Result:

A -> 1
B -> 2
C -> 2
D -> 3

No gap in ranking.

These three window functions are very common SQL interview topics.