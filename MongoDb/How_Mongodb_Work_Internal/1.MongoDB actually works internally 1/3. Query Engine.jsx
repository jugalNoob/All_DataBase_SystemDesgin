⚡ 3. Query Engine (how your query runs)

When you run:

db.users.find({ age: 20 })


MongoDB does:

Step 1: Parser
Converts query → internal AST (Abstract Syntax Tree)
Step 2: Query Planner

👉 Chooses best execution path:

Use index? (IXSCAN)
Or scan full collection? (COLLSCAN)

Example:



| Case          | Execution |
| ------------- | --------- |
| indexed field | IXSCAN    |
| no index      | COLLSCAN  |



Step 3: Execution Engine

Runs query using:

Index scan
Document fetch
Filtering
Projection