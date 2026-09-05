5️⃣ NULL Comparison Trap

Wrong:

SELECT *
FROM users
WHERE age = NULL;

Returns nothing.

Wrong:

SELECT *
FROM users
WHERE age != NULL;

Returns nothing.

Correct:

SELECT *
FROM users
WHERE age IS NULL;

and

SELECT *
FROM users
WHERE age IS NOT NULL;

Very common interview question.