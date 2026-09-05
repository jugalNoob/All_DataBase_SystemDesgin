db.main.aggregate([
  {
    $setWindowFields: {
      partitionBy: "$country",
      sortBy: { age: 1 },
      output: {
        xxxx: {
          $documentNumber: {}
        }
      }
    }
  }
])



// Partition By Country 

// sortBy age  1

//count unqie : Value



Remember this

$group → combines documents

$setWindowFields → calculates across documents but keeps each document

Common uses:

$rank → ranking
$denseRank → ranking without gaps
$documentNumber → row number
$sum → running total
$avg → moving/overall average
$shift → previous/next document value

One-line interview definition:

$setWindowFields performs calculations over a window of documents and adds the calculated result to each document without grouping them into a single document.
One-line interview definition:

$setWindowFields performs calculations over a window of documents and adds the calculated result to each document without grouping them into a single document.