2️⃣ no-store
Cache-Control: no-store

🔹 Meaning

Do NOT cache anywhere

Not browser

Not CDN

Not proxy

Not disk

🔹 When to Use

Login responses

Payment APIs

OTP responses

Sensitive financial data

🔹 Example
res.setHeader(
  'Cache-Control',
  'no-store'
);


This ensures:

Nothing is saved in cache

Always fresh from server