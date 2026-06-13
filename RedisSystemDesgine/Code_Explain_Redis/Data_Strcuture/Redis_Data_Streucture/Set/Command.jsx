| Command       | Meaning                              | Simple Example        |
| ------------- | ------------------------------------ | --------------------- |
| `SADD`        | Add value(s)                         | `SADD users "a"`      |
| `SREM`        | Remove value(s)                      | `SREM users "a"`      |
| `SMEMBERS`    | Get all values                       | `SMEMBERS users`      |
| `SISMEMBER`   | Check value exists                   | `SISMEMBER users "a"` |
| `SCARD`       | Count total members                  | `SCARD users`         |
| `SPOP`        | Remove random member                 | `SPOP users`          |
| `SRANDMEMBER` | Get random member (without removing) | `SRANDMEMBER users`   |
| `SUNION`      | Combine sets                         | `SUNION A B`          |
| `SINTER`      | Common values                        | `SINTER A B`          |
| `SDIFF`       | Difference (A - B)                   | `SDIFF A B`           |




Here’s a simple interview-friendly explanation of Redis SET commands (very easy + practical 🚀)

🔥 Redis SET Commands (Simple Meaning)

A Redis SET = unique collection of values

Now let’s understand each command simply:

🟢 1. SADD → Add value
SADD users "jugal"
SADD users "rahul"
👉 Meaning:

Add one or more values into a SET

✔ Duplicates are automatically ignored

🔴 2. SREM → Remove value
SREM users "rahul"
👉 Meaning:

Remove a value from the SET

✔ If value not exists → nothing happens

🟡 3. SMEMBERS → Get all values
SMEMBERS users
👉 Meaning:

Return all values inside the SET

Example output:

["jugal", "rahul"]
🔵 4. SISMEMBER → Check value exists
SISMEMBER users "jugal"
👉 Meaning:

Check if value is present in SET

✔ Returns:

1 → exists
0 → not exists
🟣 5. SUNION → Combine sets
SUNION set1 set2
👉 Meaning:

Merge two sets (remove duplicates automatically)

Example:

set1 = {A, B}
set2 = {B, C}

Output:

{A, B, C}
🟠 6. SINTER → Common values
SINTER set1 set2
👉 Meaning:

Get only common elements from both sets

Example:

set1 = {A, B}
set2 = {B, C}

Output:

{B}
🧠 Easy Memory Trick


| Command   | Trick    |
| --------- | -------- |
| SADD      | Add      |
| SREM      | Remove   |
| SMEMBERS  | Show all |
| SISMEMBER | Search   |
| SUNION    | Combine  |
| SINTER    | Common   |


🔥 Real-world Example
👥 Social App
SADD user:1:friends "user2"
SADD user:1:friends "user3"
Get friends:
SMEMBERS user:1:friends
Check friend:
SISMEMBER user:1:friends "user2"
🧠 Interview One-Liner

Redis SET commands are used to manage unique collections of data with fast operations like add, remove, search, union, and intersection.




🧠 Now simple explanation of missing ones
🔹 1. SCARD → Count members
SCARD users

👉 Meaning:

How many elements are inside the SET?

✔ Example:

users = {a, b, c}

Output:

3
🔹 2. SPOP → Remove random element
SPOP users

👉 Meaning:

Randomly removes and returns one element

✔ Example:

users = {a, b, c}

After SPOP:

returns: "b"
remaining: {a, c}
🔹 3. SRANDMEMBER → Random pick (NO delete)
SRANDMEMBER users

👉 Meaning:

Get random element but KEEP data safe

✔ Difference:

SPOP → deletes
SRANDMEMBER → only reads
🔹 4. SDIFF → Difference
SDIFF A B

👉 Meaning:

Items in A but NOT in B

✔ Example:

A = {1, 2, 3}
B = {2, 4}

Output:

{1, 3}
🔥 Visual Summary
A = {1,2,3}
B = {2,3,4}

SINTER → {2,3}
SUNION → {1,2,3,4}
SDIFF  → {1}