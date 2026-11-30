4. Dirty Read vs Write Skew
Problem	What happens?
Dirty read	A transaction reads another transaction's uncommitted data.
Write skew	Transactions read overlapping data and update different records, violating a shared rule.
Lost update	One transaction's update overwrites another's update.