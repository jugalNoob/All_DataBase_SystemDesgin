SELECT name
FROM users
WHERE age > (
    SELECT AVG(age)
    FROM users
);


Real Backend Usage
Find expensive products
SELECT *
FROM products
WHERE price > (
   SELECT AVG(price)
   FROM products
);