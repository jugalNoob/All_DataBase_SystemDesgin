db.manapis.aggregate([{$project:

{filter:{$cond:

{ if:{$gt:['$age' , 18]} ,

then:{$toUpper:'$name'} ,

else:0

}}}}])


:::::::::::::::::--------------------------:::::::::::::::





