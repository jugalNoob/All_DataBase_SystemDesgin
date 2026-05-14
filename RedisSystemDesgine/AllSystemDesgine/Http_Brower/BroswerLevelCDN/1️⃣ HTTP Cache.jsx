1️⃣ HTTP Cache (Most Important)

Controlled by response headers.

✅ Cache-Control

Example:

Cache-Control: public, max-age=3600


Means:

Cache for 1 hour

No request to server

🔥 Node.js Example
app.get("/image", (req, res) => {
  res.set("Cache-Control", "public, max-age=3600");
  res.sendFile("image.png");
});

🟢 Important Directives
Directive	Meaning
max-age=3600	Cache 1 hour
no-cache	Must revalidate
no-store	Don’t store
public	CDN can cache
private	Only browser cache
s-maxage	CDN cache time