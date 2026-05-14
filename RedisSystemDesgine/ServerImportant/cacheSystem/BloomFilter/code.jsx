⚡ 5. Real System Flow (FAANG Level)
Client Request
     ↓
Bloom Filter (fast memory check)
     ↓
❌ Not present → return 404 (NO DB HIT)
     ↓
✅ Maybe present
     ↓
Database (MongoDB)
     ↓
Return data

💡 6. Why This Is Powerful
Without Bloom:
10k requests/sec → 10k DB queries 😵

With Bloom:
10k requests/sec
→ 7k rejected by Bloom 🚀
→ only 3k hit DB

⚠️ 7. Important Interview Point

Say this:

“Bloom filter avoids unnecessary DB hits but allows false positives, so it must always be followed by a database check.”