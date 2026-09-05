1. Function parameters
function test(base = 100, min = 0.1, max = 0.2) {

Default values:

base = 100
min  = 0.1
max  = 0.2

Yes. 👍 This version is a proper random TTL with jitter function. Let's understand it very simply, step by step.

console.log(0.1+Math.random() * 0.1)

Why this formula?

Think of it as:

START + RANDOM RANGE

0.1 + Math.random() × 0.1
 ↑                         ↑
start                   range

So:

0.1 + 0 × 0.1       = 0.1
0.1 + 0.5 × 0.1     = 0.15
0.1 + 0.9 × 0.1     = 0.19

That's why the first step in your function:

let jitterPercent =
    minJitter + Math.random() * (maxJitter - minJitter);

with:

minJitter = 0.1
maxJitter = 0.2

becomes:

0.1 + Math.random() * (0.2 - 0.1)

which is:

0.1 + Math.random() * 0.1

and gives a random 10%–20% jitter percentage.



2 . Next Line 

What does 18.577 mean?

It means your 100-second TTL has a jitter amount of about 18.58 seconds.

So now:

baseTTL = 100 seconds
jitter  = 18.58 seconds

Your possible TTL range becomes approximately:

100 - 18.58 = 81.42 seconds

to:

100 + 18.58 = 118.58 seconds


baseTTL = 100
jitterAmount = 15

We want a random TTL somewhere between:

85 → 115

3 . Thired Line  :::::::::::: 



Last Line  :::::::::::::

// if my seond 15
    console.log(100 - 15 + Math.random() * 2*15)

1️⃣ First: (2 * jitter)
2 * jitter

means:

2 × 18.57
= 37.14



Why multiply by 2?

Because jitter represents the distance on one side of the base.

Your base is:

        100
         ↑
       baseTTL

Jitter is:

18.57

So we want to allow:

100 - 18.57 = 81.43

and:

100 + 18.57 = 118.57

Visual:

81.43              100              118.57
  |----------------|------------------|
        18.57             18.57

The total range is:

18.57 + 18.57
= 37.14

That's why:

2 * jitter

means:

"How wide is the entire random range?"




2️⃣ Second: Math.random() * (2 * jitter)

Now we have:

Math.random() * 37.14

Math.random() gives:

0 → 0.999999...

So multiplying it by 37.14 gives:

0 → 37.14

For example:

If random = 0
0 × 37.14
= 0
If random = 0.5
0.5 × 37.14
= 18.57
If random = 0.8
0.8 × 37.14
= 29.71
If random = 0.99
0.99 × 37.14
= 36.77

So:

Math.random() * (2 * jitter)

means:

"Give me a random distance from 0 up to the full jitter range."




3️⃣ Third: baseTTL - jitter

Now:

baseTTL - jitter

means:

100 - 18.57
= 81.43

This is important because 81.43 is our starting point.

We already know our desired range is:

81.43 → 118.57

So we start at:

81.43

and then add a random amount.

4️⃣ Put them together

The complete expression:

baseTTL - jitter + Math.random() * (2 * jitter)

becomes:

100 - 18.57 + Math.random() * 37.14

First:

100 - 18.57
= 81.43

So now:

81.43 + Math.random() × 37.14

Suppose:

Math.random() = 0.5

Then:

81.43 + (0.5 × 37.14)
81.43 + 18.57
= 100
Why not just do this?

You might ask:

Math.random() * 37.14

That gives:

0 → 37.14

But we need:

81.43 → 118.57

So we shift the range upward by adding:

baseTTL - jitter

Think of it like this:

Math.random() * 37.14

0 ─────────────────────── 37.14

Then add 81.43:

81.43 ─────────────────── 118.57

That's the trick. 🔥

Final mental model
baseTTL - jitter + Math.random() * (2 * jitter)

Think:

              FULL RANGE
        ←────────────────────→

       81.43       100       118.57
         ↑           ↑           ↑
         │           │           │
      minimum      base       maximum
         │                       │
         └────── 37.14 ─────────┘
                  ↑
              2 * jitter




              Specifically:

     MINIMUM
        ↓
     100 - 15
        ↓
       85
        +
        ↓
 RANDOM DISTANCE
        ↓
  Math.random() × 30
        ↓
     0 → 30

Final:

85 + (0 → 30)

Therefore:

85 → 115
One-line meaning

Start at baseTTL - jitterAmount, then randomly move forward by 0 to 2 × jitterAmount.

So the final TTL is randomly distributed around your original baseTTL:

85 ←────── 100 ──────→ 115
       baseTTL

That's why this is useful for Redis cache TTL jitter: different cache keys get different expiration times instead of all expiring at exactly 100 seconds.