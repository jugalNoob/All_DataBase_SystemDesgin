3. DENSE_RANK() → $denseRank
db.employees.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      dense_rank:{
        $denseRank:{}
      }
    }
  }
}
])
Output
Jugal 50000 Rank=1
Ram   50000 Rank=1
Shyam 70000 Rank=2

No gaps:

1
1
2
Difference
Rank
50000 → 1
50000 → 1
70000 → 3

Gap exists.

Dense Rank
50000 → 1
50000 → 1
70000 → 2

No gap.