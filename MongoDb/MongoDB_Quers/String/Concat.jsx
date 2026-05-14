db.manapis.aggregate([
  { 
    $project: {
      fullNameCountry: { $toUpper: { $concat: ["$name", " - ", "$country"] } }
    } 
  }
])


db.manapis.aggregate([
  {
    $project: {
      fullName: {
        $concat: [
          { $toUpper: "$name" },
          "-",
          { $toString: "$age" }
        ]
      }
    }
  }
])



db.manapis.aggregate([
{
 $project:{
   nameLength:{ $strLenCP:"$name" }
 }
}
])




db.manapis.aggregate([{$project:{_id:0 , name:1}}])


Type "it" for more
 db.manapis.aggregate([{$project:{ name:0}}]).pretty()

 

 db.manapis.aggregate([{$project:{NameCountry:{$concat:['$name' , '-' , '$country']}}}])