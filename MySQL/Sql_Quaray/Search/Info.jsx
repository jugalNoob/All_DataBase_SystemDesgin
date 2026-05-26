Examples of LIKE patterns in SQL:

1. Starts with A
SELECT * FROM public.users


WHERE name LIKE 'A%';

Matches:

Aman
Ajay
Ankit

Explanation:

A% = starts with A + anything after

2. Ends with A

SELECT * FROM public.users


WHERE name LIKE '%A';

Matches:

RAMA

SITA

Explanation:

%A = anything before + ends with A

3. Contains A

SELECT * FROM <public class="users">

</public>
WHERE name LIKE '%A%';

Matches:

KARAN

AMAN

RAHUL

Explanation:

%A% = A can be anywhere

4. A_ → A + one character

SELECT * FROM public.users

WHERE name LIKE 'A_';

Matches:

AB
AC
A1

Jay
JON
jim


NOT matched:

ABC
AMAN
A

SELECT * FROM public.users


WHERE name ILIKE 'J____';

Explanation:

_ = exactly one character


| Pattern      | Meaning         | Example Match |
| ------------ | --------------- | ------------- |
| `'__'`       | exactly 2 chars | AB            |
| `'A__'`      | A + 2 chars     | ABC           |
| `'%sharma%'` | contains sharma | karansharma   |
| `'J____'`    | J + 4 chars     | Jugal         |
