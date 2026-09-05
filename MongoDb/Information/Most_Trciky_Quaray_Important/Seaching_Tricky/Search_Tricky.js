19. Search API Query (Most Common)


db.manapis.find({
  $or: [
    { name: /ju/i },
    { email: /ju/i },
    { country: /ju/i }
  ]
})+

Used in:




3 :::: Tricky cherck Name Length :::::::::::::

db.manapis.find({
  $expr: {
    $eq: [
      { $strLenCP: "$name" },
      4
    ]
  }
})



::: check First ::::::::::::::::

db.manapis.find({name:/ju/i})
db.manapis.find({name:/^ju/i})//first 
db.manapis.find({  name:/ju$/i  }) //check last 
db.manapis.find({  name:/^ju$/i  }) //Both are  Same 



:::::: Check Dash ..._________

db.manapis.find({name:/...../i})
db.manapis.find({name:/^.....$/i}) //start or end equal number 
db.manapis.find({name:/^{5}$/i}) //start or end equal number 
db.manapis.find({name:/^.{5}/i})
db.manapis.find({name:/^.{1,5}/i})//Bettween start row class ::::::

