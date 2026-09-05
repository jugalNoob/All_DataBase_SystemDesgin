Step 2️⃣ GROUP BY age

Now PostgreSQL creates groups using the age column.

Group 20:
  Ram
  Shyam

Group 25:
  Aman

Group 30:
  Ravi
  Karan

So yes:

✅ GROUP BY age means:

Take age column

and make groups/buckets from same values

Step 3️⃣ COUNT(*) works INSIDE each group

Now count rows inside every bucket.

20 → 2 rows
25 → 1 row
30 → 2 rows
Step 4️⃣ SELECT Output


| age | count |
| --- | ----- |
| 20  | 2     |
| 25  | 1     |
| 30  | 2     |


Important Understanding

This part:

GROUP BY age

creates groups.

Then this:

COUNT(*)

counts rows inside each group.

Visual Understanding
Before GROUP BY
All rows together
After GROUP BY age
[20] -> 2 rows
[25] -> 1 row
[30] -> 2 rows
Meaning of COUNT(*)
COUNT(*)

means:

👉 Count rows.

Not specifically count age values.

Difference
COUNT(age)

Counts non-null ages.

COUNT(*)

Counts all rows.

