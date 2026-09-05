SELECT columns
FROM table1
WHERE EXISTS (
    SELECT 1
    FROM table2
    WHERE condition
);


:::::::::::::::::::::::::::::::::::::::::::::::::::::::
EXISTS vs IN

Suppose you want customers who placed orders.

Using IN

SELECT *
FROM Customers
WHERE id IN (
    SELECT customer_id
    FROM Orders
);

Using EXISTS

SELECT *
FROM Customers c
WHERE EXISTS (
    SELECT 1
    FROM Orders o
    WHERE o.customer_id = c.id
);