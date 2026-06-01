Race Condition Explained in Easy English

A Race Condition happens when two or more requests try 
to use or change the same data at the same time, causing
 incorrect results.

Think of it like two people editing the same document simultaneously.


::--:::
Real Life Example

You have:

Account Balance = ₹1000

Two requests arrive at the same time:

Request A: Withdraw ₹500
Request B: Withdraw ₹700
What Request A Does

Reads balance:

1000

Calculates:

1000 - 500 = 500

Plans to save:

500



::--::
What Request B Does

Also reads balance:

1000

Calculates:

1000 - 700 = 300

Plans to save:

300


:::::::::::::::::-----------------:::

What Happens?

Suppose A saves first:

Balance = 500

Then B saves:

Balance = 300

Final balance:

300

But actual result should be:

1000 - 500 - 700 = -200

or one withdrawal should fail.

The data became incorrect because both requests raced to update the same value.

That's why it is called a Race Condition.


