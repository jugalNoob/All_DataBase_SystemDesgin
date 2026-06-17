UPDATE users
SET name = 'jugal',
    age = 20
WHERE id = 20;

// -------------------------->>>
Interview Tricky Point

If you forget the WHERE clause:

UPDATE users
SET age = 20;



// 3. Incr Like MOngodb ----------->>

UPDATE users
SET name = 'jugal',
    age = 20,
    likes = likes + 1
WHERE id = 20;



Decrement by 1  ------------------------->><><></></>


UPDATE users
SET likes = likes * 2
WHERE id = 20;


MULTIPLY ------------------------->>>


UPDATE users
SET likes = likes * 2
WHERE id = 20;


//Like View 

UPDATE users
SET likes = likes * 2,
    views = views + 1
WHERE id = 20;



// --- >>Update  All user Important 
UPDATE users
SET name = 'kio',
    age = 30
WHERE age > 18;
