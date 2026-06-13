DENSE_RANK()
1 A 40
1 B 40
2 C 30


ELECT 
    ROW_NUMBER() OVER(ORDER BY age DESC) AS line_number,
    name, 
    age
FROM users;


select
	DENSE_RANK() OVER(ORDER BY age DESC) AS dense_rank,
    name, 
    age
FROM users;
Visualizing the Outputd



Visualizing the Outputdense_ranknamescoreWhat happened?1Alex95Ties 
for 1st1Jugal95Ties for 1st2Emma80No gap! Gets the very next number.The Ultimate Comparison: The Big Three Side-by-SideThis is the most famous interview question regarding SQL window functions. Look at how all three functions handle the exact same data differently:namescoreROW_NUMBER()(Blind Counter)RANK()(Gaps Allowed)DENSE_RANK()(No Gaps Allowed)Alex95111Jugal95211Rohan95311Emma8044 (Skips 2 and 3)2 (Starts right at 2)SummaryROW_NUMBER(): 1, 2, 3, 4 (Sequential lines)RANK(): 1, 1, 1, 4 (Skips ranks after a tie)DENSE_RANK(): 1, 1, 1, 2 (Never skips a rank)Now you have completely mastered the core concept of the "Big Three" files in your directory!Should we move on to the LAG - LEAD folder to see how we can look at previous or next rows?


select 
     DENSE_RANK() over(order by age ASC)
	 as jugalsharma,
	 id,
	 name,
	 age
from users