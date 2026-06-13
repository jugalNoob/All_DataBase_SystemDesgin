
1. :::::::::::::::______________::::::::::::::::::::::


db.users.find({
  name: /ju/i
})

db.manapis.find({name:/ju/i})

db.users.find({
  name: /ju/i
})

db.manapis.find({name:/ju/i})



2. Starts With "ju" :::::::::::-=--:::::::::::::::

db.manapis.find({
  name: /^ju/i
})


db.users.find({
  name: /^ju/i
})


db.manapis.find({name:
    /^ju/i})


3. end ::::::::::: 00000000000 :::::::::::::

db.manapis.find({name:/al$/i})

4.Nanme space ---------------:::

db.manapis.find({name:/^.....$/})