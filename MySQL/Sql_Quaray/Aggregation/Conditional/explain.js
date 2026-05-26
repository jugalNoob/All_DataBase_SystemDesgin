Your query now works because the SQL statement is complete and properly structured.

SELECT name,
       CASE
           WHEN age > 18 THEN 'Adult'
           ELSE 'Minor'
       END AS status
FROM users;

What happens step-by-step:

1. FROM users

PostgreSQL first reads data from the users table.

Example table:

name	age
Ram	25
Sam	15
2. SELECT name

It selects the name column.

3. CASE

CASE works like an IF-ELSE condition in programming.

Equivalent JavaScript:

if (age > 18) {
   status = "Adult";
} else {
   status = "Minor";
}

SQL version:

CASE
   WHEN age > 18 THEN 'Adult'
   ELSE 'Minor'
END
4. AS status

Creates a new temporary column named status.

So output becomes:

name	status
Ram	Adult
Sam	Minor
Why previous error happened

Earlier PostgreSQL saw only:

FROM users;

because:

partial query executed
or cursor selection issue
or incomplete previous query

But now the database receives the FULL valid statement:

SELECT ... FROM users;

so it works correctly ✅