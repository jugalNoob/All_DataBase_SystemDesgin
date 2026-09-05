⭐ Interview shortcut

When checking a query, look at:

1. winningPlan
       ↓
   COLLSCAN or IXSCAN?

2. nReturned
       ↓
   How many returned?

3. totalDocsExamined
       ↓
   How many documents checked?

4. totalKeysExamined
       ↓
   How many index entries checked?

5. executionTimeMillis
       ↓
   How long?

The big idea is:

explain() is like a report card for your MongoDB query. It tells you how MongoDB searched for your data and how much work it had to do.