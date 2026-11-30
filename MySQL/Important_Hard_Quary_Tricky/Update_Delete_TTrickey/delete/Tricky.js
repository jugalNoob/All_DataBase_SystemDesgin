1 . use Limit in sql 

DELETE FROM users
WHERE id IN (
    SELECT id
    FROM users
    WHERE age = 22
    LIMIT 2
);


2. 