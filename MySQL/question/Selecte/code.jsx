SELECT * FROM users
WHERE email = $1
  AND name = $2
  AND age = $3
LIMIT 1;
// FindOne  -->onlyOne
 

SELECT * FROM users
WHERE email = $1
  AND name = $2
  AND age = $3

// Find -- >>all 





⚡ Optional (Dynamic Query - Advanced 🔥)

If some fields may be missing:

SELECT * FROM users
WHERE ($1 IS NULL OR email = $1)
  AND ($2 IS NULL OR name = $2)
  AND ($3 IS NULL OR age = $3);


👉 Works like flexible MongoDB query