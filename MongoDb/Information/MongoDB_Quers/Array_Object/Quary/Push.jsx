
// Update all Object 



db.objectarray.updateMany(
  {

    "timers.status": "Completed"
  },
  {
    $inc: {
      "timers.$.hours": 1
    }
  }
)





11. Add new review

db.products.updateOne(
{
    name: "iPhone 16"
},
{
    $push: {
        reviews: {
            user: "Amit",
            rating: 5,
            comment: "Awesome"
        }
    }
}
)




12. Remove review

12. Remove review
db.products.updateOne(
{
    name: "iPhone 16"
},
{
    $pull: {
        reviews: {
            user: "Rahul"
        }
    }
}
)