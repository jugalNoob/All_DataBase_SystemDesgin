
00:: -::
db.manapis.aggregate([{$project:{fuulname:{$map:{input:'$hobbies' , as:'h' , in:{$toUpper:'$$h'}}}}}])


01 :: - ::
db.manapis.aggregate([
  {
    $project: {
      hobbies: {
        $map: {
          input: "$hobbies",
          as: "h",
          in: { $concat: ["Hobby: ", "$$h"] }
        }
      }
    }
  }
])




4️⃣ Conditional Logic inside $map


{
  $project: {
    hobbies: {
      $map: {
        input: "$hobbies",
        as: "h",
        in: {
          $cond: [
            { $eq: ["$$h", "cricket"] },
            "SPORT",
            "$$h"
          ]
        }
      }
    }
  }
}



👉 Replace "cricket" with "SPORT"

5️⃣ Combine $map + $filter (Advanced 🔥)
{
  $project: {
    filtered: {
      $filter: {
        input: {
          $map: {
            input: "$hobbies",
            as: "h",
            in: { $toUpper: "$$h" }
          }
        },
        as: "x",
        cond: { $ne: ["$$x", "MUSIC"] }
      }
    }
  }
}


👉 Convert to uppercase AND remove "MUSIC"

⚠️ Common Mistakes

❌ Wrong:

input: 'hobbies'


✅ Correct:

input: '$hobbies'

🔥 Key Concept