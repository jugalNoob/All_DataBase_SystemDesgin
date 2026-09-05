1. Find users where any address has city = 'Delhi'


SELECT *

FROM users

WHERE addresses @> '[{"city":"Delhi"}]';





2. Find users where any address has pincode = 400001


SELECT *

FROM users

WHERE addresses @> '[{"pincode":400001}]';



3. Find users where an object contains both fields
SELECT *
FROM users
WHERE addresses @> '[{"city":"Delhi","pincode":110001}]';



4. Expand the JSON array into rows


SELECT
    name,
    jsonb_array_elements(addresses) AS address
FROM users;

Output:

name   | address
-------------------------------
Jugal  | {"city":"Delhi","pincode":110001}
Jugal  | {"city":"Mumbai","pincode":400001}



5. Search by city using jsonb_array_elements()
SELECT *
FROM users
WHERE EXISTS (
    SELECT 1
    FROM jsonb_array_elements(addresses) AS addr
    WHERE addr->>'city' = 'Delhi'
);


6. Search by pincode
SELECT *
FROM users
WHERE EXISTS (
    SELECT 1
    FROM jsonb_array_elements(addresses) AS addr
    WHERE (addr->>'pincode')::int = 110001
);


7. Return only the city names
SELECT
    name,
    addr->>'city' AS city
FROM users,
jsonb_array_elements(addresses) AS addr;

Output:

name   | city
---------------
Jugal  | Delhi
Jugal  | Mumbai



8. Return only the pincodes
SELECT
    name,
    (addr->>'pincode')::int AS pincode
FROM users,
jsonb_array_elements(addresses) AS addr;
9. Search with multiple conditions

Find users who have an address in Delhi with pincode 110001:

SELECT *
FROM users
WHERE EXISTS (
    SELECT 1
    FROM jsonb_array_elements(addresses) AS addr
    WHERE addr->>'city' = 'Delhi'
      AND (addr->>'pincode')::int = 110001
);
Most important JSONB