MongoDB Example

Old

{
 name:"Rahul"
}

Migration

db.users.updateMany(
 {},
 {
   $set:{
      active:true
   }
 }
)

Now

{
 name:"Rahul",
 active:true
}
SQL Example

Old

Users

id
name

Migration

ALTER TABLE Users
ADD email VARCHAR(100);