3. $densify

Introduced in MongoDB 5.1.

Creates missing documents in a sequence.

Useful for:

Daily reports
Monthly reports
Graphs
Analytics
Time series

Imagine your sales collection:

[
 { day:1, sales:100 },
 { day:3, sales:200 },
 { day:6, sales:400 }
]

Days 2, 4, 5 are missing.

Without $densify
Day 1

Day 3

Day 6

Graph looks broken.