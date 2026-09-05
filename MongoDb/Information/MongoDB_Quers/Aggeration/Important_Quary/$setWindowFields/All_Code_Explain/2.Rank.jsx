2. RANK() → $rank

Suppose:

Jugal 50000
Ram   50000
Shyam 70000
MongoDB
db.employees.aggregate([
{
  $setWindowFields:{
    sortBy:{salary:1},
    output:{
      rank:{
        $rank:{}
      }
    }
  }
}
])



db.lives.aggregate([{$setWindowFields:
   {sortBy:{name:1}  ,output: 
   { jugalsharma: { $rank:{} } } }  }


   




Output
Jugal 50000 Rank=1
Ram   50000 Rank=1
Shyam 70000 Rank=3

Notice:

1
1
3

Rank 2 is skipped.