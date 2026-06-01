db.manapis.aggregate([
  {
    $project: {
      arramap: {
        $cond: {
          if: { $gt: ["$age", 18] },
          then: {
            $map: {
              input: "$hobbies",
              as: "hh",
              in: { $toUpper: "$$hh" }
            }
          },
          else: "$$REMOVE"
        }
      }
    }
  }
])


db.manapis.aggregate([{$project:{mapname:{$map:{input:'$hobbies' , as:'hh' , in:'$$hh'}}}}])



db.manapis.aggregate([{$project:{mapname:{$map:{input:'$hobbies' , as:'as' , in:'$$as'}}}}])



db.manapis.aggregate([{$project:{mapname:{$map:{input:'$hobbies' , as:'hh' , in:{$toUpper:'$$hh'}}}}}])



///------------------->>>

db.manapis.aggregate([{$project:{names:{$cond:{  if:{$gt:['age' ,18]} , then:{$toUpper:'$name'}  , else:'0'}}}}])