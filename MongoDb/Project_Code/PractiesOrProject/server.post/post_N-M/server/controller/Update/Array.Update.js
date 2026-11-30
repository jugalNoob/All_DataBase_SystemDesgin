
function test(req,res){

    try {
        
const array=  db.manapis.updateOne(
{ country: "Panama" },
{ $push: { hobbies: "coding" } }
);



const array2=  db.manapis.updateOne(
{ country: "Panama" },
{ $addToSet: { hobbies: "coding" } }
);






db.manapis.updateOne(
  { country: "Panama" },
  
  {
    $push: {
      hobbies: {
        $each: ["main", "redis"]
      }
    }
  }
);



console.log(array)

    } catch (error) {

        console.log(error)
        
    }
}
test()