Think of SQL filtering like asking very specific questions from your data table.

🧠 1. WHERE = “Filter rows”

WHERE is used to pick only the data you want.

👉 Example:

SELECT * FROM users
WHERE age > 18;

✔ Meaning: “Give me users whose age is greater than 18”



🧠 2. AND = “All conditions must be true”

Use AND when every condition must match

SELECT * FROM users
WHERE age > 18 AND city = 'Delhi';

✔ Meaning:
“Age > 18 AND city must be Delhi”

❌ If one condition fails → row is rejected



🧠 3. OR = “Any condition can be true”

Use OR when at least one condition is enough

SELECT * FROM users

WHERE city = 'Delhi' OR city = 'Mumbai';

✔ Meaning:

“Give users from Delhi or Mumbai”





🧠 4. IN = “Shortcut for multiple OR”

Instead of writing many ORs:

SELECT * FROM users
WHERE city IN ('Delhi', 'Mumbai', 'Pune');

✔ Same as:

WHERE city = 'Delhi' OR city = 'Mumbai' OR city = 'Pune'






🧠 5. BETWEEN = “Range filter”

Used for numbers or dates

SELECT * FROM users
WHERE age BETWEEN 18 AND 25;

✔ Meaning: age ≥ 18 AND age ≤ 25




🧠 6. LIKE = “Pattern search”

Used for searching text

SELECT * FROM users
WHERE name LIKE 'A%';

✔ Meaning: names starting with “A”

Common patterns:

'A%' → starts with A
'%A' → ends with A
'%A%' → contains A




🧠 7. Brackets () = “Control logic (VERY IMPORTANT)”

Without brackets, SQL can confuse logic.


❌ Wrong:


SELECT * FROM uses

WHERE city = 'Delhi' OR city = 'Mumbai' AND age > 18;



✔ SQL reads this as:


city = 'Delhi' OR (city = 'Mumbai' AND age > 18)

✔ Correct:

SELECT * FROM users


WHERE (city = 'Delhi' OR city = 'Mumbai') AND age > 18;

✔ Meaning:


“User must be 18+ AND from Delhi or Mumbai”


🚀 Final Interview Trick


Always think like this:


AND → strict (all true)

OR → flexible (any true)

IN → multiple values shortcut

BETWEEN → range

LIKE → text search

() → control priority (VERY IMPORTANT)


💡 Real-Life Analogy

Imagine filtering job candidates:


WHERE (skills = 'Node.js' OR skills = 'Java')


AND experience > 2


✔ Meaning:


Candidate must know Node.js OR Java
AND must have > 2 years experience