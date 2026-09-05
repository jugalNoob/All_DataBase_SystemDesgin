Why Do Companies Use Both?

Suppose you work at Netflix.

Old profile

{
 "name":"Jugal"
}

Netflix launches Profile Pictures.

New users

{
 "name":"Rahul",
 "profilePic":"abc.jpg"
}

The application first supports both old and new profiles.

This is Schema Evolution.

Later, Netflix wants every user to have a default profile picture.

They run a background script.

db.users.updateMany(
 {},
 {
   $set:{
      profilePic:"default.png"
   }
 }
)

This is Schema Migration.