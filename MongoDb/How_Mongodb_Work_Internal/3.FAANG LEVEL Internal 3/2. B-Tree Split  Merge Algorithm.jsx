🧠 2. B-Tree Split / Merge Algorithm (CORE DB ENGINE TOPIC)

MongoDB indexes = B+ Trees

📦 Insert flow:
Step 1:

Find correct leaf node

Step 2:

Insert key

⚠️ If page is full → SPLIT happens
🔥 Split process:

Example:

[10, 20, 30, 40, 50]


Insert 25 → overflow

Split:
Left node   Right node
[10,20,25]  [30,40,50]


👉 Middle key promoted to parent

🧠 Merge happens when:
too many deletes
underflow page
⚡ Why this matters:

👉 Ensures:

O(log n) search
balanced tree
predictable performance