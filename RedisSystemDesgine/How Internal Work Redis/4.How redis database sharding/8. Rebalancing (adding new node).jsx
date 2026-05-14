🔥 8. Rebalancing (adding new node)

When you add a node:

Before:
Node A → 0–8000
Node B → 8001–16383


After adding Node C:

Node A → 0–5000
Node B → 5001–10000
Node C → 10001–16383

What happens internally?

Redis:

Moves hash slots (not full data dump)
Transfers only affected keys
Gradually migrates data

👉 This is called slot migration