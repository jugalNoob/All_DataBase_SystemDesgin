db.SetwindowFields.aggregate([{ $setWindowFields
:{ partitionBy:
'$department',
sortBy:{salary:1} 
,output:{ 
jugal:{ 
$documentNumber:{}  
} }  } }])



Step 1: partitionBy: "$department"

MongoDB first splits the collection into separate groups based on department.

It creates two partitions:

IT Partition
Jugal   50000
Ankit   25000
Jugal   35000
Mohan   70000
Ram     60000
HR Partition
Ravi    45000
Anku    50000
Shyam   40000

Think of partitionBy as saying:

"Treat each department as its own independent list."

Step 2: sortBy: { salary: 1 }

Now MongoDB sorts inside each partition only.

IT after sorting
Ankit   25000
Jugal   35000
Jugal   50000
Ram     60000
Mohan   70000
HR after sorting
Shyam   40000
Ravi    45000
Anku    50000

Notice:

IT is sorted independently.
HR is sorted independently.
MongoDB does not mix HR and IT together.
Step 3: $documentNumber

Now numbering starts inside each partition.

IT
Ankit   25000   1
Jugal   35000   2
Jugal   50000   3
Ram     60000   4
Mohan   70000   5
HR
Shyam   40000   1
Ravi    45000   2
Anku    50000   3

Notice the numbering:

IT starts at 1
HR also starts at 1

Each partition has its own numbering.




Easy Interview Rule

Think of $setWindowFields as doing 
three things in this order:

Collection
      │
      ▼
partitionBy
(Split into groups)
      │
      ▼
sortBy
(Sort each group separately)
      │
      ▼
Window Function
($documentNumber, $rank, $denseRank, etc.)