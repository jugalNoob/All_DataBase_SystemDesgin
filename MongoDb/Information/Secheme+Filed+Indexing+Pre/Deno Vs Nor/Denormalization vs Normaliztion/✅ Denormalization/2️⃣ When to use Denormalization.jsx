2️⃣ When to use Denormalization (Embedded Scheme)

Use Denormalization when:

Read-heavy apps – most operations are fetching data.
Related data is often accessed together – like user + posts + comments.
Data rarely changes – updates are simpler if they happen less often.
Speed matters more than storage – one query returns all needed data.



Example projects:

Social media apps – Instagram, Twitter (user feed + posts + likes)
Blog or news sites – posts + comments + reactions
Analytics dashboards – fast aggregation of related data

Key point: Reads are super fast, but updates can be harder if the same data is repeated.


| Feature       | Normalization                  | Denormalization         |
| ------------- | ------------------------------ | ----------------------- |
| Data location | Separate collections (refs)    | Embedded documents      |
| Best for      | Write-heavy, update-heavy apps | Read-heavy apps         |
| Update cost   | Low (one place)                | High (may repeat)       |
| Storage       | Efficient                      | More space              |
| Example       | Banking, E-commerce            | Instagram, Blogs, Feeds |



1️⃣ Why Normalization is common
Most enterprise systems (banks, e-commerce, HR software) use normalized data because:
They need data consistency.
Data changes frequently.
They want to avoid duplicates to save storage and avoid errors.
Normalization is standard for SQL databases like PostgreSQL, MySQL, Oracle.

✅ Example: Banking systems, e-commerce orders, employee management.

2️⃣ Why denormalization is also widely used
Web apps / social media / analytics dashboards often denormalize data,
 especially in NoSQL databases like MongoDB:
To serve data fast (read-heavy apps).
To reduce complex queries.
Embedding related info in one document makes one query enough.

✅ Example: Instagram feed, Twitter feed, blog posts + comments, dashboards.

Big companies often mix both:
Core data → normalized (for consistency)
Read-heavy data → denormalized (for speed)
3️⃣ Real-world approach
SQL-heavy systems → mostly normalized
NoSQL / document-heavy systems → mostly denormalized
Hybrid approach → Many companies do both, depending on the use case

Example: Instagram

User, followers → normalized (for consistency)
User posts + likes + comments → denormalized (embedded for fast feed)
✅ Key takeaway

Every company does not only normalization.
They choose normalization or denormalization based on:

Read vs write frequency
Data consistency needs
Storage vs speed requirements