Project Structure
project/
│
├── models/
│   └── User.js
│
├── migrations/
│   └── addEmailField.js
│
├── config/
│   └── db.js
│
└── package.json
Step 1: Old User Schema
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String
});

module.exports = mongoose.model("User", userSchema);

Existing documents:

{
  "name": "Jugal"
}
{
  "name": "Rahul"
}
Step 2: New Schema

Business wants an email.

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        default: null
    }
});

module.exports = mongoose.model("User", userSchema);

New users will now save email.

Step 3: Migration Script

Create migrations/addEmailField.js

const mongoose = require("mongoose");
const User = require("../models/User");

async function migrate() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/mydb");

        const result = await User.updateMany(
            { email: { $exists: false } },
            {
                $set: {
                    email: null
                }
            }
        );

        console.log(result);

        console.log("Migration Completed");

        process.exit();
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

migrate();

Run it:

node migrations/addEmailField.js
Before Migration
{
  "name": "Jugal"
}
After Migration
{
  "name": "Jugal",
  "email": null
}
Another Example

Add status.

Old document

{
  "name": "Jugal"
}

Migration

await User.updateMany(
    {},
    {
        $set: {
            status: "Active"
        }
    }
);

Result

{
  "name": "Jugal",
  "status": "Active"
}
Rename a Field

Old

{
    "name":"Jugal"
}

Business wants

{
    "fullName":"Jugal"
}

Migration

await User.updateMany(
    {},
    {
        $rename: {
            name: "fullName"
        }
    }
);
Remove a Field
await User.updateMany(
    {},
    {
        $unset: {
            age: ""
        }
    }
);
Change Data

Suppose all users have

{
    "status":"pending"
}

Business wants

{
    "status":"active"
}

Migration

await User.updateMany(
    { status: "pending" },
    {
        $set: {
            status: "active"
        }
    }
);
Real Company Flow
1. Old Schema

{name}

        │
        ▼

2. Deploy New Code

{name, email}

(Application supports both schemas)

        │
        ▼

3. New Users

{name, email}

Old Users

{name}

        │
        ▼

4. Run Migration Script

updateMany()

        │
        ▼

5. All Users

{name, email}
Common Migration Operations
Requirement	MongoDB Operation
Add new field	$set
Rename field	$rename
Remove field	$unset
Change field value	$set
Convert data type	Aggregation pipeline or script
Interview Tip

Migration scripts are not part of your API routes. They are separate scripts that you run once (or as needed) during deployment to update existing data. This keeps your application code clean and avoids repeatedly modifying the same documents every time the application starts.