🧩 4. How keys are mapped

Example:

SET user:1 "A"
SET user:2 "B"
SET order:99 "C"


Internally:

user:1  → slot  42  → Node A
user:2  → slot 900 → Node B
order:99 → slot 1200 → Node C