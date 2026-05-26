SELECT name,
       CASE
           WHEN age > 18 THEN 'Adult'
           ELSE 'Minor'
       END AS status
FROM users;