🚀 1. Your Data Model (base context)
user {
  name,
  price,
  age,
  birthDate,
  bloodGroup,
  email,
  hobbies,
  country,
  bio,
  isEligible,
  gender,
  date
}
🧠 2. API → Index Mapping Table (Production Style)
🔐 1. Authentication APIs
API	Purpose	Query Pattern	Index
POST /signup	create user	insert	{ email: 1 } (unique)
POST /login	auth check	find by email	{ email: 1 } (unique)
Why?
login must be O(1)
email lookup must be fast & unique
🔎 2. Search APIs
API	Purpose	Query Pattern	Index
GET /users/search?q=abc	search users by name	text search	{ name: "text" }
Why?
supports fuzzy search
replaces LIKE queries (slow without index)
🌍 3. Filtering + Listing APIs
API 1:
GET /users?country=India&limit=20
Query	Index
filter by country	{ country: 1 }
API 2:
GET /users?country=India&sort=price
Query	Index
filter + sort	{ country: 1, price: 1 }
API 3:
GET /users?country=India&minAge=18
Query	Index
demographic filter	{ country: 1, age: 1 }
📊 4. Dashboard / Analytics APIs
API:
GET /admin/users/recent
Query	Index
latest users	{ date: -1 }
API:
GET /admin/users/stats?country=India
Query	Index
aggregation + filter	{ country: 1, date: -1 } (optional improvement)
🎯 5. User Profile APIs
API	Purpose	Index
GET /user/:email	fetch profile	{ email: 1 }
GET /user/:id	fetch by id	_id (default index)
⚡ 6. Business Logic APIs
API:
GET /users/eligible
Query	Index
filter eligible users	{ isEligible: 1 } (if frequent)

👉 If rare query → NO index (important production rule)

🧠 3. Final Index Strategy Summary
🔐 Core Indexes
{ email: 1 } (unique)
{ name: "text" }
{ date: -1 }
⚡ Compound Indexes (performance layer)
{ country: 1, price: 1 }
{ country: 1, age: 1 }
📊 Optional / conditional indexes
{ isEligible: 1 }   // only if frequently queried
🚀 4. How companies decide indexes (VERY IMPORTANT)

They follow this process:

✔ Step 1: Collect API logs
which endpoints are hit most
✔ Step 2: Find slow queries
COLLSCAN detection using explain()
✔ Step 3: Build index ONLY for:
top 20% queries (80/20 rule)
✔ Step 4: Validate with:
explain("executionStats")
⚡ 5. Golden Production Rules
✔ Rule 1: Index = API-driven

👉 not schema-driven

✔ Rule 2: Prefer compound indexes

👉 avoid multiple single indexes

✔ Rule 3: Don’t index everything

👉 every index slows writes

✔ Rule 4: Always validate with explain()

👉 check IXSCAN vs COLLSCAN

🧠 6. Mental model (very important)
API request → Query pattern → Index → Execution plan → Response
🔥 7. One-line interview answer

👉 “In production systems, each REST API is mapped to a specific MongoDB index based on its query pattern, ensuring login uses unique indexes, search uses text indexes, and filtering APIs use compound indexes to optimize read performance while balancing write overhead.”

🚀 If you want next level

I can also give you:

🔥 
Real Netflix API → index design (feed system)
🔥 
Amazon search system full indexing architecture
🔥 
30 tricky index+API interview questions
🔥 
MongoDB performance tuning checklist