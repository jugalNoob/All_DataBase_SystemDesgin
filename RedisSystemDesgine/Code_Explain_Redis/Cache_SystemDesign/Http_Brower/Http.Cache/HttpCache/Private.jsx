1️⃣ private
Cache-Control: private, max-age=60

🔹 Meaning

Only the browser can cache it

CDN / shared proxies CANNOT cache it

🔹 When to Use

User-specific data

Authenticated responses

Profile APIs

Dashboard data

🔹 Example
res.setHeader(
  'Cache-Control',
  'private, max-age=60'
);



Why?

Because:

GET /profile
Authorization: Bearer token


You do NOT want CDN to cache one user's profile and serve it to another user.