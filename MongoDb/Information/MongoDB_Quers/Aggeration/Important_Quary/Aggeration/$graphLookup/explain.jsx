$graphLookup is one of MongoDB's most advanced aggregation stages.

Simple Meaning

$lookup = find data one level away

$graphLookup = find data many levels away recursively

Think:

Manager
  ↓
Employee
  ↓
Junior Employee
  ↓
Intern

$graphLookup can traverse the whole hierarchy automatically.

Example: Employee Hierarchy

Collection: employees

{
  _id: 1,
  name: "CEO",
  managerId: null
}

{
  _id: 2,
  name: "Manager",
  managerId: 1
}

{
  _id: 3,
  name: "Developer",
  managerId: 2
}

{
  _id: 4,
  name: "Intern",
  managerId: 3
}
Find all subordinates of the CEO
db.employees.aggregate([
  {
    $match: { name: "CEO" }
  },
  {
    $graphLookup: {
      from: "employees",
      startWith: "$_id",
      connectFromField: "_id",
      connectToField: "managerId",
      as: "subordinates"
    }
  }
])
Output
{
  name: "CEO",
  subordinates: [
    { name: "Manager" },
    { name: "Developer" },
    { name: "Intern" }
  ]
}

MongoDB follows:

CEO (_id=1)
   ↓
Manager (managerId=1)
   ↓
Developer (managerId=2)
   ↓
Intern (managerId=3)

automatically.

Understanding the Fields
$graphLookup: {
  from: "employees",

Search in this collection.

startWith: "$_id"

Start from the current document's _id.

For CEO:

startWith: 1
connectFromField: "_id"

Take _id from the found document.

connectToField: "managerId"

Match it against managerId.

as: "subordinates"

Store results in this field.

Category Tree Example
Electronics
 ├─ Mobile
 │   ├─ Android
 │   └─ iPhone
 └─ Laptop

Collection:

{
  _id: 1,
  name: "Electronics",
  parentId: null
}

{
  _id: 2,
  name: "Mobile",
  parentId: 1
}

{
  _id: 3,
  name: "Android",
  parentId: 2
}

$graphLookup can fetch the entire category tree.

Social Network Example
A → B → C → D

Find all connected friends.

Advanced Options
Limit recursion depth
maxDepth: 2

Only go 2 levels deep.

Store depth
depthField: "level"

Output:

{
  name: "Developer",
  level: 2
}
Real-World Use Cases
Organization Chart
CEO
 ├─ Manager
 │   ├─ Developer
 │   └─ Tester
Product Categories
Electronics
 └─ Mobile
     └─ Android
Comment Threads
Comment
 └─ Reply
     └─ Reply
         └─ Reply
Friend Networks
User A
 └─ User B
     └─ User C
Interview Answer

$graphLookup performs recursive searches within a collection. It is used for hierarchical or tree-like data structures such as employee-manager relationships, category trees, comment threads, and social network connections.

Easy Memory Trick
$lookup      = One level join

$graphLookup = Recursive join
               (join again and again and again)

For fresher interviews, just understanding the employee hierarchy example is usually enough to explain $graphLookup confidently.