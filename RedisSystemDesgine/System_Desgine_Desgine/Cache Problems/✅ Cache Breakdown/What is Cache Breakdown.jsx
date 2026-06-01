

❓ What is Cache Breakdown (Hot Key Problem)?

Single key expires → thousands of requests hit DB

💥 Example:

Viral post cache expires

✅ Solution:

Distributed Lock (Redlock)

Never expire hot keys

Background refresh (SWR)