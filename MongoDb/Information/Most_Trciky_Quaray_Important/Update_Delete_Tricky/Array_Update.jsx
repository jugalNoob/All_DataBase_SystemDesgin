db.manapis.updateOne(
  { name: 'xxx' },
  {
    $push: { hoobies: 'xxnx' },
    $inc: { price: 1 }
  }
)


db.manapis.updateOne(
  { age: 47 },
  {
    $pull: {
      hobbies: "dubia"
    },
    $inc: {
      age: 1
    },
    $set: {
      gender: "male"
    }
  }
)



// ::: ---------->>> 

db.manapis.updateMany(
  { age: { $gt: 18 } },
  {
    $push: { hoobies: "xxnx" },
    $inc: { price: 1 }
  }
)


{ age: { $gt: 18 } }   // Greater than 18
{ age: { $gte: 18 } }  // Greater than or equal to 18
{ age: { $lt: 18 } }   // Less than 18
{ age: { $lte: 18 } }  // Less than or equal to 18
{ age: { $ne: 18 } }   // Not equal to 18