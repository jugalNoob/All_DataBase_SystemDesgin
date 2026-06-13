3️⃣ immutable
Cache-Control: public, max-age=31536000, immutable

🔹 Meaning

This resource will NEVER change

Browser should NEVER revalidate it

Skip ETag checks

🔹 When to Use

Versioned static assets

CSS

JS bundles

Images with hash in filename

Example:

app.3f5d9a.js
logo.98ds2.png


If filename changes → content changed
If filename same → content same

🔹 Example
res.setHeader(
  'Cache-Control',
  'public, max-age=31536000, immutable'
);


1 year cache 🔥