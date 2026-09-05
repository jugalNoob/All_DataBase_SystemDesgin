Imagine You Own a School

You have a student database.

Day 1

Every student has only a name.

{
  "name": "Jugal"
}

Your application is built for this.

After 6 Months

The school decides every student should also have an email.

New student

{
  "name": "Rahul",
  "email": "rahul@gmail.com"
}

But the old student is still

{
  "name": "Jugal"
}

Now you have two questions.

Question 1

Can my application work with both documents?

YES.

That is Schema Evolution.

Question 2

Should I update all old students so they also have email?

YES.

Running the update is Schema Migration.

Visual Timeline
Version 1

{
 name
}

        ↓

Business Requirement

Need email

        ↓

Version 2

{
 name,
 email
}

Now there are two separate things happening.