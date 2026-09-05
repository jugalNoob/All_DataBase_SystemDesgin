3. Index Migration
Meaning

Suppose database has

10 million users

Search

email

takes

15 seconds.

Now create index.

email index

Search becomes

20 ms

Creating index on huge database is called Index Migration.




Why Migration?

Production database already has data.

Need index without stopping server.

Background Index

Older MongoDB

background:true

Nowadays

Indexes are created with minimal blocking.