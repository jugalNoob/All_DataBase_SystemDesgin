🚀 14. End-to-end flow (REAL SYSTEM VIEW)
Write:
Client
 → compute slot
 → route to correct node
 → store in RAM
 → replicate to replicas
 → (optional) AOF log

Read:
Client
 → compute slot
 → direct node lookup
 → return value

🧠 15. Why Redis sharding is so fast

✔ No central coordinator
✔ Direct node access
✔ O(1) hash slot lookup
✔ Memory-based storage
✔ Minimal network hops

⚔️ 16. Redis sharding vs traditional DB sharding