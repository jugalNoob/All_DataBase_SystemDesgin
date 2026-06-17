
my main question is i am use two indexing like price age  if i am add secorein quary so my indexing is work

db.manapis.find({
  price: 142,
  age: 46,
  secore:100, 
   isEligible:true
}).explain("executionStats")


userSchema.index({ price :1 , age:1 });


Better understanding:

✔ Correct version:

👉 price + age are used to find documents quickly using index
👉 score + isEligible are used to filter results after fetching documents