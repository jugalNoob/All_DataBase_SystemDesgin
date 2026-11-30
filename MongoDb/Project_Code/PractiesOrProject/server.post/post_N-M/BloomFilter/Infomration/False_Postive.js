6. False positive

This is the most important Bloom Filter concept.

Imagine:

userBloom.has("random@gmail.com")

returns:

true

But MongoDB says:

User.findOne({
  email: "random@gmail.com"
})

returns:

null

This is a:

FALSE POSITIVE

Therefore your application must always verify true results against MongoDB.

Never do this:

if (userBloom.has(email)) {
    // User definitely exists ❌
}

Instead:

if (!userBloom.has(email)) {
    // Definitely doesn't exist
    return;
}

// Maybe exists
const user = await User.findOne({ email });


::::::::::::::: 2 :::::::::::::::::::::::::::


Yes, exactly. You understood it correctly. ✅

A false positive means:

Bloom Filter → TRUE
MongoDB      → User does NOT exist

Example:

const email = "random@gmail.com";

const bloomResult = userBloom.has(email);

console.log(bloomResult);
// true

But then MongoDB:

const user = await User.findOne({
  email: "random@gmail.com"
});

console.log(user);
// null

So:

                 random@gmail.com
                       │
                       ▼
                Bloom Filter
                       │
                       │ true
                       ▼
                 "Maybe exists"
                       │
                       ▼
                   MongoDB
                       │
                       │ null
                       ▼
                 User NOT found

That is a false positive.

Why does Bloom Filter do this?

Because Bloom Filter is a probabilistic data structure.

It is designed to guarantee:

false → definitely NOT present

But:

true → MAYBE present

Not:

true → definitely present ❌

For example, imagine:

Bloom Filter bits:

0 1 0 1 1 0 1 0 1 1 0 0 ...

When you add:

user@gmail.com

multiple hash functions set some bits to 1.

Later:

random@gmail.com

may happen to hash to positions where all required bits are already 1 because other users set them.

Therefore Bloom says:

TRUE

even though that email was never inserted.

That's the false positive.

Your login architecture is therefore correct
const exists = userBloom.has(email);

if (!exists) {
  // Definitely doesn't exist
  return res.status(404).json({
    message: "User does not exist"
  });
}

// Bloom says MAYBE
const user = await User.findOne({
  email
});

if (!user) {
  // False positive
  return res.status(404).json({
    message: "User does not exist"
  });
}

// Actually exists
return res.status(200).json({
  message: "User exists",
  user
});

The key sentence to remember for interviews is:

A Bloom Filter can have false positives but cannot have false negatives, assuming it is correctly maintained.

So:

Bloom FALSE → definitely absent
Bloom TRUE  → maybe present → verify with MongoDB

That's the core concept.