In PostgreSQL, you can search arrays in several ways depending on what you need.

Assume your table contains:

name	hobbies
Jugal	{Coding,Cricket,Reading}
Anku	{Football,Music}
Rahul	{Coding,Gaming}


1. Check if an array contains a value (ANY)

Find users whose hobbies include "Coding":

SELECT *

FROM users

WHERE 'Coding' = ANY(hobbies);

Result:

Jugal
Rahul



2. Using the @> operator (contains)



Find arrays that contain "Coding":

SELECT *
FROM users
WHERE hobbies @> ARRAY['Coding'];

Result:

Jugal
Rahul




3. Match multiple values

Users who have both Coding and Cricket:

SELECT *
FROM users
WHERE hobbies @> ARRAY['Coding', 'Cricket'];

Result:

Jugal


4. Check if arrays overlap (&&)

Suppose your table has:

id | hobbies
---|-------------------------
1  | {Coding, Gaming}
2  | {Music, Cricket}
3  | {Coding, Reading}
4  | {Travel, Jammu}

Query:

SELECT *
FROM users
WHERE hobbies && ARRAY['jammu', 'Coding'];

Result:

1 | {Coding, Gaming}
3 | {Coding, Reading}
4 | {Travel, Jammu}

Because each matching row contains at least one of:

jammu
Coding

PostgreSQL && = array overlap

Think of it like:

['Coding', 'Gaming']
        &&
['Jammu', 'Coding']

        ↓

     Coding ✅


Arrays overlap (any common element)
check any Value In array 


Users who have Coding OR Music:

SELECT *
FROM users
WHERE hobbies && ARRAY['Coding', 'Music'];

Result:

Jugal
Anku
Rahul
5. Get array length


SELECT
    name,
    array_length(hobbies, 1) AS total_hobbies
FROM users;


7. nin :::: 

| MongoDB | PostgreSQL                  |
| ------- | --------------------------- |
| `$in`   | `&& ARRAY[...]`             |
| `$nin`  | `NOT (array && ARRAY[...])` |
| `$all`  | `@> ARRAY[...]`             |


Suppose:

hobbies TEXT[]
MongoDB
db.users.find({
  hobbies: { $nin: ["Coding", "Gaming"] }
});

This means: don't match users whose array contains Coding or Gaming.

PostgreSQL equivalent

For an array column, use NOT with &&:

SELECT *
FROM users
WHERE NOT (hobbies && ARRAY['Coding', 'Gaming']);

Meaning:

hobbies && ARRAY['Coding', 'Gaming']
       ↓
Does ANY value overlap?

NOT(...)
       ↓
No overlap

So:
SELECT *
FROM users
where NOT (hobbies && ARRAY['Coding'])

= hobbies contains neither Coding nor Gaming.

Important difference

If you want one specific value not present:

SELECT *
FROM users
WHERE NOT (hobbies @> ARRAY['Coding']);

But the simpler PostgreSQL way is often:

WHERE NOT ('Coding' = ANY(hobbies))
Quick MongoDB → PostgreSQL




6. Search with unnest()

Convert each hobby into its own row:

SELECT
    name,
    unnest(hobbies) AS hobby
FROM users;

Output:

Jugal   Coding
Jugal   Cricket
Jugal   Reading
Anku    Football
Anku    Music




7. Check for an empty array


SELECT *
FROM users
WHERE hobbies = '{}';


8. Check for NULL
SELECT *
FROM users
WHERE hobbies IS NULL;