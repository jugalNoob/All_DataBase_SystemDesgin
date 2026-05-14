1️⃣1️⃣ Full-Text Search Index

Advanced search engine behavior.

PostgreSQL
CREATE INDEX idx_fulltext
ON articles
USING GIN(to_tsvector('english', content));
Query
SELECT *
FROM articles
WHERE to_tsvector(content)
@@ to_tsquery('database');
Used In
blogs
search engines
documentation systems