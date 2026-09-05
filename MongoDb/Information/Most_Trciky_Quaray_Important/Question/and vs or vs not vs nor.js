4. $not = reverse ONE condition

$not works differently from $nor.

Example:

db.manapis.find({
  age: {
    $not: { $gte: 18 }
  }
})

Meaning:

Find ages that are NOT >= 18.

Therefore:

15 ✅
20 ❌
30 ❌
40 ❌

So effectively:

age < 18

Another example:

db.manapis.find({
  age: {
    $not: { $lte: 30 }
  }
})

means:

age > 30




1. $or = at least ONE must be true
db.manapis.find({
  $or: [
    { age: { $lt: 18 } },
    { age: { $gt: 30 } }
  ]
})

Meaning:

Give me users whose age is less than 18 OR greater than 30.

Result:

15 ✅
20 ❌
30 ❌
40 ✅

Think:

A OR B

A = true  → ✅
B = true  → ✅
both true → ✅
both false → ❌


2. $and = ALL must be true
db.manapis.find({
  $and: [
    { age: { $gte: 18 } },
    { age: { $lte: 30 } }
  ]
})

Meaning:

Age must be 18 or greater AND 30 or less.

Result:

15 ❌
20 ✅
30 ✅
40 ❌

So this finds:

18 ≤ age ≤ 30

You can often write this more simply:

db.manapis.find({
  age: {
    $gte: 18,
    $lte: 30
  }
})


3. $nor = NONE of the conditions can be true

This is the important one for your question.

You wrote:

db.manapis.find({
  $nor: [
    { age: { $gte: 18 } },
    { age: { $lte: 30 } }
  ]
})

Read it as:

NOT (age >= 18) AND NOT (age <= 30)

Let's test each age.

Age 15
age >= 18 → false
age <= 30 → true

One condition is true → $nor ❌

Age 20
age >= 18 → true
age <= 30 → true

Conditions are true → $nor ❌

Age 40
age >= 18 → true
age <= 30 → false

One condition is true → $nor ❌

So there is actually no age that can satisfy your $nor.

Why?

Because every number is either:

>= 18

or

<= 30

There is no number that is simultaneously:

< 18
AND
> 30

Therefore your query returns nothing.


Very important difference
$nor: [
  { age: { $gte: 18 } },
  { age: { $lte: 30 } }
]

means:

NOT(age >= 18)
AND
NOT(age <= 30)

which becomes:

age < 18
AND
age > 30

Impossible.


Whereas:

$or: [
  { age: { $lt: 18 } },
  { age: { $gt: 30 } }
]

means:

age < 18
OR
age > 30

which gives:

15 ✅
20 ❌
30 ❌
40 ✅

A useful trick: $nor is basically $or + NOT around the whole thing:

NOR(A, B)
    ↓
NOT(A OR B)
    ↓
NOT A AND NOT B

This is why $nor can feel confusing at first.