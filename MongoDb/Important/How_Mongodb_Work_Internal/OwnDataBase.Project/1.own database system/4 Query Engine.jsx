🟠 PHASE 3: Query Engine

Now you support:

find({ age: 25 })
find({ age: { $gt: 20 } })

You need:
Parser (convert query → AST)
Filter engine
Execution engine
Pipeline:
Query → Parser → Optimizer → Executor → Result

🔥 Concepts:
Tree traversal
functional programming
query optimization