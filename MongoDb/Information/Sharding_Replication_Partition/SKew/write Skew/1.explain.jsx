Write Skew in Database System Design
Write skew happens when two transactions read the same data, make decisions based on what they read, and then update different records. Both transactions can commit, but together they break a business rule.

Let's understand it with a simple example.
1. Example: Hospital doctors
Imagine a hospital has two doctors on duty. At least one doctor must remain on duty.

Database:
Doctor	On duty
Jugal	Yes
Rahul	Yes

Two transactions happen at almost the same time.
Transaction A — Jugal
Reads the table and sees Rahul is on duty.

Decides Jugal can go off duty.
Sets Jugal = No



Transaction B — Rahul
Reads the table and sees Jugal is on duty.

Decides Rahul can go off duty.
Sets Rahul = No



Final database state
Doctor	On duty
Jugal	No
Rahul	No

Problem: Nobody is on duty!


Each transaction made a reasonable decision based on its own snapshot. But together, they violated the rule that at least one doctor must remain on duty.

That is write skew.