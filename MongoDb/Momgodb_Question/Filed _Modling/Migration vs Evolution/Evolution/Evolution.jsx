During Schema Evolution

Now your database contains 
both types of documents.

Old user

{
  "name": "Jugal"
}

New user

{
  "name": "Rahul",
  "email": "rahul@gmail.com"
}

Your application is written like this:

console.log(user.name);

if (user.email) {
  console.log(user.email);
}

Result:

Old user:

Name: Jugal

New user:

Name: Rahul
Email: rahul@gmail.com

✅ The application works correctly for both users.

This is Schema Evolution.
