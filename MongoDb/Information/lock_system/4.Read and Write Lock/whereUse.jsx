Real Backend Projects
Product Catalog
Amazon Product Page

GET requests = Millions

Price updates = Few

Read/Write Lock is better.

News Website
Read Article = Millions

Edit Article = Few

Read/Write Lock is better.

Banking
Balance Update
Money Transfer
Payment

Usually we don't use a Read/Write Lock pattern directly.

We use:

Database transactions
Row locks
Optimistic locking
Pessimistic locking

because correctness is more important than read performance.