🧠 2. B-Tree Index Internals (core performance engine)

MongoDB indexes = B+ Trees

📦 Structure:
            Root
          /      \
     Internal     Internal
     /   \           \
  Leaf   Leaf        Leaf

⚡ How lookup works:

Example:

db.users.find({ age: 25 })


Steps:

Go to root node
Traverse tree (log n)
Reach leaf node
Get pointer to document


| Operation       | Complexity |
| --------------- | ---------- |
| Index search    | O(log n)   |
| Collection scan | O(n)       |



🧠 Why FAANG cares:

Because IXSCAN vs COLLSCAN = interview favorite
