2. Lock
What is it?

A lock prevents multiple requests from modifying 
the same resource simultaneously.

Example
Account Balance
      │
      ▼
   LOCKED

Only one request can enter.

Others wait.

Flow
Acquire Lock
      │
      ▼
Read Data
      │
      ▼
Update Data
      │
      ▼
Release Lock


Problem Solved

Race conditions.

Use Cases
Banking
Inventory
Payment processing
Ticket booking