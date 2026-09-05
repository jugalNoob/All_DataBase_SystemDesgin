Receive email
      │
      ▼
Find user in MongoDB
      │
      ├── User not found → 404
      │
      ▼
Check blockedUntil
      │
      ├── Blocked → 403
      │
      ▼
Update password
      │
      ▼
Increment updateCount
      │
      ▼
If updateCount >= 3
      │
      ▼
Set blockedUntil