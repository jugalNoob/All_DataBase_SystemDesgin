1. Update a single user
UPDATE users
SET name = 'Karan Sharma'
WHERE id = 16;

✔ Updates only the user whose id = 16.

2. Update all users
UPDATE users
SET age = age + 1;

Every user's age increases by 1.

Before
id	name	age
1	Jugal	20
2	Karan	25
3	Rahul	30
After
id	name	age
1	Jugal	21
2	Karan	26
3	Rahul	31
3. Update multiple columns

Your query is missing a comma.

❌ Incorrect

UPDATE users
SET age = age + 1
    name = 'Johnny Sins'
WHERE id = 10;

✅ Correct

UPDATE users
SET age = age + 1,
    name = 'Johnny Sins'
WHERE id = 10;