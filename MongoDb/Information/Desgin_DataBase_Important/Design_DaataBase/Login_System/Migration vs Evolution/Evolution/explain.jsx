Step 1
Old Users
{name}

        ↓

Step 2
Deploy New Application
(Application supports both)
        ↓

Old User
{name}

New User
{name, email}

✅ Schema Evolution

        ↓

Step 3
Run Migration Script

{name}
   ↓

{name, email:null}

✅ Schema Migration

        ↓

Final

All Users

{name, email}