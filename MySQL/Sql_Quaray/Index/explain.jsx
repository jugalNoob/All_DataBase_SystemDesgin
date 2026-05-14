Database Indexing

Indexing is used to make queries fast.

Without index:

Database checks every row

With index:

Database jumps directly to data

Like:

Without Index	With Index
reading full book	using book index page
Why Indexing is Important

Suppose table has:

100 million users

Query:

SELECT *
FROM users
WHERE email = 'ram@gmail.com';

Without index:

Full table scan (slow)

With index:

Direct lookup (fast)