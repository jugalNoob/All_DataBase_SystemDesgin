🧠 3. Query Execution Engine (VERY IMPORTANT)

When you run a query:

db.users.find({ age: 25 })


MongoDB internally does:

Step 1: Parser

Converts query → internal AST

Step 2: Query Planner

Chooses best plan:

Plans:
COLLSCAN (full scan)
IXSCAN (index scan)

👉 It runs multiple plans (multi-planner system)

Step 3: Execution Engine

Executes pipeline:

Fetch → Filter → Project → Return

⚡ Optimization rule:

MongoDB always tries:

👉 $match → INDEX → pipeline