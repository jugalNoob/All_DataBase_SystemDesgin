🔁 6. Step-by-step request flow
Example:
GET user:1

Step 1: Client computes slot
CRC16(user:1) % 16384 = 42

Step 2: Find node

Client has cluster map:

Slot 0–5000   → Node A
Slot 5001–10000 → Node B
Slot 10001–16383 → Node C


So:

42 → Node A

Step 3: Request sent directly
Client → Node A → response


👉 No central router needed (important!)