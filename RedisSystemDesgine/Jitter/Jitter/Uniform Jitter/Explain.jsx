If jitter is 10%, the range is 450–550.
If jitter is 15%, the range is 425–575.
If jitter is 20%, the range is 400–600.



Step 1: Pick a random percentage
const jitterPercent =
    0.1 + Math.random() * (0.2 - 0.1);

Suppose

Math.random() = 0.5

Then

0.1 + 0.5 * 0.1
= 0.1 + 0.05
= 0.15

So

jitterPercent = 15%

Every execution gets a different value.

Examples:

Run 1 → 12%
Run 2 → 17%
Run 3 → 19%
Run 4 → 11%
Step 2: Convert percentage to seconds
jitterAmount = baseTTL * jitterPercent

If

baseTTL = 500

jitterPercent = 15%

then

500 × 0.15 = 75

So

jitterAmount = 75 seconds


Step 3: Calculate the range

The code does

baseTTL - jitterAmount

and

baseTTL + jitterAmount

So

500 - 75 = 425

500 + 75 = 575

Now the TTL can be any random integer between 425 and 575.

425 --------------------- 500 ---------------------- 575


Step 4: Pick a random value


Math.random() * (2 * jitterAmount)

Since

jitterAmount = 75

then

2 × 75 = 150

So

Math.random() * 150

Suppose

Math.random() = 0.4

Then

0.4 × 150 = 60

Now

425 + 60 = 485

TTL becomes

485 seconds
Another Example

Suppose

Math.random() = 0.9

Then

0.9 × 150 = 135

425 + 135 = 560

TTL becomes

560 seconds
Why use 2 * jitterAmount?

Imagine:

Base TTL = 500
Jitter = 75

You want values 75 below and 75 above the base.

So the total width is:

75 + 75 = 150

That's why:

2 * jitterAmount

creates a range of 150 seconds, and adding it to the lower bound (500 - 75) gives values between 425 and 575.

Visual
Base TTL = 500

           75 sec             75 sec
<----------------------500---------------------->
425                                        575

Random TTL examples:

430
442
458
470
491
503
519
540
558
572
Your question: "500 510 to 520 under work?"

Actually, no. With:

cacheTTL(500, 0.1, 0.2)

the TTL is not limited to 510–520. It can be anywhere from roughly 400–600, depending on the randomly chosen jitter percentage:

If jitter is 10%, the range is 450–550.
If jitter is 15%, the range is 425–575.
If jitter is 20%, the range is 400–600.

This randomness is intentional. In systems like Redis, adding jitter prevents many cache entries from expiring at exactly the same moment, reducing the risk of a cache stampede where many requests simultaneously hit the database.