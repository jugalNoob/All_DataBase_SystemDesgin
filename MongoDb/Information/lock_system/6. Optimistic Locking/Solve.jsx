Problem It Solves
1. Lost Update Problem

Without it:

A writes
B overwrites A
2. Race Condition in Updates
Two users update same data
Advantage
No locking → high performance

Better than mutex in read-heavy systems.

Disadvantage
Update may fail → retry needed