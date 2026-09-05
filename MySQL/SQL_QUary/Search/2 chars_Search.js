Select * from public.users


🔹 What is ILIKE?
ILIKE = case-insensitive LIKE

So:

'A' ILIKE 'a'   → TRUE


WHERE NAME ILIKE '_a_'


WHERE NAME ILIKE '___'

WHERE NAME ILIKE 'A__'

WHERE Name ILIKE '__A'



🔹 What is ILIKE?
ILIKE = case-insensitive LIKE

So:

'A' ILIKE 'a'   → TRUE
🔹 Wildcards in SQL
Symbol	Meaning
_	exactly 1 character
%	0 or more characters


1️⃣ WHERE name ILIKE '_a_'
Meaning:
3-letter names
2nd letter = a
Example matches:
cat  ✅
bat  ✅
man  ❌ (2nd letter not a)
aa   ❌ (only 2 letters)

2️⃣ WHERE name ILIKE '___'
Meaning:
exactly 3 characters long
Matches:
cat ✅
dog ✅
ram ✅
jo  ❌ (2 letters)
john ❌ (4 letters)


3️⃣ WHERE name ILIKE 'A__'
Meaning:
3-letter names starting with A
Matches:
Ali ✅
Amy ✅
Aar ❌ (if not exactly 3 chars)
Bob ❌
4️⃣ WHERE name ILIKE '__A'
Meaning:
3-letter names ending with A
Matches:
Tina ❌ (4 letters)
Ria  ❌ (3 letters but last not A? depends)
TNA  ❌
BDA  ✅
🔥 Quick Visual Rule
'A__'  → starts with A
'__A'  → ends with A
'_a_'  → A in middle
'___'  → exactly 3 letters
⚠️ Important Concept
_ = POSITION based matching

It does NOT search content randomly.

Example:

ILIKE '_a_'

means:

first letter ANY
second letter a
third letter ANY

🚀 Real-world usage
Username validation
WHERE username ILIKE 'a__%'

means:

starts with A
at least 3 characters
Search system
WHERE name ILIKE '%john%'

means:

contains "john" anywhere
🧠 Interview one-liner

_ matches exactly one character position in SQL pattern matching, while % matches any number of characters, and ILIKE performs case-insensitive matching.