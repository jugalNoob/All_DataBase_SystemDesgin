Part 2 — Schema Migration

Later your manager says

Every user MUST have an email.

Now you cannot leave old users without email.

You update every document.

db.users.updateMany(
 {},
 {
   $set: {
      email: null
   }
 }
)

Old document

Before

{
 "name":"Jugal"
}

After

{
 "name":"Jugal",
 "email":null
}

This update process is

Schema Migration



::::::::  Explain ::::::::::::::::


Think Like a Mobile Phone

Imagine WhatsApp.

Old version

Name

Photo

New version

Name

Photo

Status

Old users don't have Status.

New users do.

The app still works.

This is

Schema Evolution.

Months later WhatsApp creates a Status for everyone.

Status:""

for all users.

That update is

Schema Migration.

