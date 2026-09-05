
7. What is a Unique Key?

A Unique Key ensures duplicate
 values are not allowed.

Example:

CREATE TABLE users(

email VARCHAR(100)

UNIQUE

);

Allowed:

email
a@gmail.com

Not Allowed:

email
a@gmail.com
a@gmail.com

Difference from Primary Key:

Multiple UNIQUE keys are allowed.

Only one PRIMARY KEY is allowed.

UNIQUE allows NULL
 (database-dependent), PRIMARY KEY does not.


8. What is a NOT NULL Constraint?

NOT NULL ensures a column must 
always have a value.


Example:

CREATE TABLE users(

name VARCHAR(50)

NOT NULL

);

Valid:

name
Jugal

Invalid:

NULL


9. What is a DEFAULT Constraint?

A DEFAULT value is automatically
 inserted when no value is provided.

Example:

CREATE TABLE users(

status VARCHAR(20)

DEFAULT 'Active'

);

Insert:

INSERT INTO users()

VALUES();

Stored:

status
Active