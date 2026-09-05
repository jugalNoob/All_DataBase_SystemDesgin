🧠 Interview Trick Summary
_  = single character
%  = many characters
LIKE  = case-sensitive
ILIKE = case-insensitive

1 . 

select * from public.users
where   name ILIKE '%r__e__%'




🔥 1. Starts with a letter
WHERE name LIKE 'A%'

👉 Names starting with A
Example: Alice, Amit

🔥 2. Ends with a letter
WHERE name LIKE '%n'

👉 Ends with n
Example: Karan, John

🔥 3. Contains substring
WHERE name LIKE '%ar%'

👉 Contains “ar” anywhere
Example: Karan, Mark

🔥 4. Exact length (3 characters)
WHERE name LIKE '___'

👉 Exactly 3 letters
Example: Ram, Ali

🔥 5. 2nd character is ‘a’
WHERE name LIKE '_a%'

👉 Second letter = a
Example: Man, Cat

🔥 6. 3rd character is ‘t’
WHERE name LIKE '__t%'

👉 Third letter is t
Example: Peter, Mathew

🔥 7. Starts with A and 3 characters only
WHERE name LIKE 'A__'

👉 Only 3-letter names starting with A
Example: Ali, Amy

🔥 8. Ends with A and 3 characters only
WHERE name LIKE '__a'

👉 Last letter is a
Example: Ria, Tina (no)

🔥 9. Case-insensitive search (PostgreSQL)
WHERE name ILIKE '%john%'

👉 Matches: John, john, JOHN

🔥 10. Starts with vowel
WHERE name LIKE 'A%'
   OR name LIKE 'E%'
   OR name LIKE 'I%'
   OR name LIKE 'O%'
   OR name LIKE 'U%'

👉 Names starting with vowels

🔥 11. NOT LIKE (exclude pattern)
WHERE name NOT LIKE 'A%'

👉 Exclude names starting with A

🔥 12. Must contain exactly one character between
WHERE name LIKE 'A_A'

👉 A + any 1 char + A
Example: Ala, Aba

🔥 13. Phone number pattern (10 digits)
WHERE phone LIKE '__________'

👉 Exactly 10 digits

🔥 14. Starts with country code +91
WHERE phone LIKE '+91%'

👉 Indian numbers

🔥 15. Complex real interview pattern
WHERE name ILIKE 'A%' 
  AND name LIKE '%n'
  AND LENGTH(name) > 5

👉

starts with A
ends with n
length > 5

Example: Arjun, Amaan