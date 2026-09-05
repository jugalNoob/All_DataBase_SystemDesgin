1:1

You can use one collection or two collections.

Example:

users
----------------
_id
name
age

If profile is small, you can keep it inside the same document:

users
 └── profile

Or use two collections:

users       profiles
   1 ─────── 1

So 1:1 does NOT mean one database.