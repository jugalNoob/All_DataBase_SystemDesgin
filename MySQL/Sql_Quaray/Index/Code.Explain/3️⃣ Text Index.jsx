3️⃣ Text Index

Used for searching text.

MongoDB
db.products.createIndex({ description: "text" })
Query
db.products.find({
   $text: { $search: "gaming laptop" }
})
PostgreSQL Full Text Search
CREATE INDEX idx_search
ON products
USING GIN(to_tsvector('english', description));
Use Cases
Google-like search
product search
blog search
Example

Search:

"iphone 15 pro"

Without text index:

slow scanning

With text index:

optimized search