🔥 Real-World Use Cases
1. Stock Price Change
date	price
Day1	100
Day2	120
Day3	110

Use LAG(price) to compare today's price with yesterday's.

2. Monthly Revenue Growth


month	revenue
Jan	1000
Feb	1500
Mar	1800
LAG(revenue)

Compare current month revenue with previous month.

3. Kafka/Event Analytics


event_time
10:00
10:01
10:05
LAG(event_time)

Find time gap between events.



🔥 LAG with Offset

Default:

LAG(salary)

means:

LAG(salary, 1)

Look 1 row back.

Look 2 rows back:

LAG(salary, 2)

Example:

salary
1000
1200
1500

For 1500:

LAG(salary,2) = 1000
🔥 LEAD with Offset
LEAD(salary, 2)

Look 2 rows ahead.

🎯 Interview Questions
What is LAG()?

Returns data from a previous row without using a self join.

What is LEAD()?

Returns data from a next row without using a self join.

Why use LAG/LEAD instead of a self join?
Simpler query
Better readability
Designed for row-to-row comparisons