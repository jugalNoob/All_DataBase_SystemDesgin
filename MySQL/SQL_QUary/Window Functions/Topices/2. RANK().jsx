The confusion is that RANK() ranks based on the column you specify in ORDER BY inside the OVER() clause.

Your query is:

SELECT
    RANK() OVER (ORDER BY country ASC) AS jugalsharma,
    name,
    price,
    *
FROM public.users;

Here, PostgreSQL is ranking by country, not age.

Alex: 95 points (1st place)

Jugal: 95 points (1st place)

Emma: 80 points

Because Alex and Jugal tied, they both get Rank 1. But because two people are holding the top spots, Emma does not get 2nd place. She drops down to 3rd place. The number 2 is completely skipped!

The SQL Code
SQL
SELECT 
    RANK() OVER(ORDER BY score DESC) AS exam_rank,
    name, 
    score
FROM test_results;
Visualizing the Output

exam_rank	name	score	What happened?
1	Alex	95	Ties for 1st
1	Jugal	95	Ties for 1st
3	Emma	80	  Rank 2



What if we have a bigger tie?Let's see what happens if three people tie for 1st place:exam_ranknamescore1Alex951Jugal951Rohan954Emma80💡 Notice: Since three people shared Rank 1, SQL skips positions 2 and 3 entirely. The next available rank becomes 4.Comparison: ROW_NUMBER() vs RANK()To make sure it's 100% clear, look at how ROW_NUMBER() and RANK() handle the exact same tied data side-by-side:namescoreROW_NUMBER()RANK()Alex9511Jugal952 (No ties allowed)1 (Ties allowed)Emma8033 (Gaps allowed)ROW_NUMBER() doesn't care about ties; it just blindly counts lines 1, 2, 3.RANK() cares about ties, gives them the same number, and creates a gap.Next in your folder is 3. DENSE_RANK().jsx. Do you want to see how it removes that gap 