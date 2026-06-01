
Important Difference


| Operator | Meaning           | Order Matters | Extra Values Allowed |
| -------- | ----------------- | ------------- | -------------------- |
| `$in`    | Any value matches | ❌             | ✅                    |
| `$all`   | All values exist  | ❌             | ✅                    |
| `$eq`    | Exact full array  | ✅             | ❌                    |




1️⃣ $in → Match ANY value
db.manapis.find({
  hobbies: { $in: ['reboot', 'firewall'] }
})
Meaning

Find documents where hobbies contains:

reboot
OR
firewall
Result

✅ Jugal
✅ Aman
✅ Ravi

Because at least one value matched.

2️⃣ $all → Match ALL values
db.manapis.find({
  hobbies: { $all: ['reboot', 'firewall'] }
})
Meaning

Document must contain BOTH:

reboot
firewall

Order does NOT matter.

Result

✅ Jugal
✅ Ravi
❌ Aman

Because Aman only has firewall.

3️⃣ $eq → Exact array match
db.manapis.find({
  hobbies: { $eq: ['reboot', 'firewall'] }
})
Meaning

Array must be EXACTLY:

["reboot", "firewall"]

Same:

values
order
length
Result

✅ Ravi
❌ Jugal (extra value exists)
❌ Aman

Important Difference


| Operator | Meaning           | Order Matters | Extra Values Allowed |
| -------- | ----------------- | ------------- | -------------------- |
| `$in`    | Any value matches | ❌             | ✅                    |
| `$all`   | All values exist  | ❌             | ✅                    |
| `$eq`    | Exact full array  | ✅             | ❌                    |


Real Backend Examples
$in

User has ANY allowed role:

db.users.find({
  roles: { $in: ['admin', 'moderator'] }
})
$all

User must have BOTH permissions:

db.users.find({
  permissions: { $all: ['read', 'write'] }
})
$eq

Exact tags/configuration:

db.products.find({
  tags: { $eq: ['mobile', 'apple'] }
})
Array Search Internally

MongoDB stores arrays like indexed elements:

hobbies[0] = "reboot"
hobbies[1] = "firewall"

So MongoDB can:

scan elements
use multikey indexes
match individual array items efficiently
Best Practice

Usually in real applications:

✅ $in → most common
✅ $all → permissions/tags
⚠️ $eq → less common because exact array order is strict