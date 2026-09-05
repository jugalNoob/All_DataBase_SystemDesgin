UPDATE users

SET hobbies = ARRAY['Redis', 'Node.js', 'MongoDB']

WHERE id = 1;



2. Add an element to the end


UPDATE users
SET hobbies = array_append(hobbies, 'Docker')
WHERE id = 1;




3. Add an element to the beginning
UPDATE users
SET hobbies = array_prepend('JavaScript', hobbies)
WHERE id = 1;

Result:

{JavaScript,Coding,Reading}



4. Remove an element
UPDATE users
SET hobbies = array_remove(hobbies, 'Reading')
WHERE id = 1;

Result:

{Coding}


5. Replace one value with another

UPDATE users
SET hobbies = array_replace(hobbies, 'Coding', 'Redis')
WHERE id = 1;

Result:

{Redis,Reading}


6. Concatenate another array
UPDATE users
SET hobbies = hobbies || ARRAY['Kafka', 'AWS']
WHERE id = 1;

Result:

{Coding,Reading,Kafka,AWS}

7. Update a specific element by index

PostgreSQL arrays are 1-based.

UPDATE users
SET hobbies[2] = 'Redis'
WHERE id = 1;

Before:

{Coding,Reading}

After:

{Coding,Redis}