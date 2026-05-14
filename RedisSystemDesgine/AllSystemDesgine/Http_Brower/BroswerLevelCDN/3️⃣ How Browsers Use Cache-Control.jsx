🟢 3️⃣ How Browsers Use Cache-Control

Flow for a browser:

Browser requests GET /products.

Response includes:

Cache-Control: public, max-age=60

Browser stores response locally.

Next request within 60s:

Browser serves from local cache

No request goes to server → reduces traffic

After 60s, browser revalidates using ETag or Last-Modified (if provided).