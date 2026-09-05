14. check Your Null Value ? 
db.manapis.find({ name: { $exists: false } })
db.manapis.aggregate([{$project:{ _id:0 , name:1 , age:{ $ifNull:['age',0]} } }])



