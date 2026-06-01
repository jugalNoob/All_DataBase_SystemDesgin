Where Database Lock is Used?
1. Banking Systems
Withdraw money
Transfer money
Balance update

Must avoid wrong balance.

2. E-Commerce Inventory
Product stock = 1

Two users buy:

Database lock ensures:

Only one order succeeds
3. Ticket Booking
Seat A1

Two users:

User A → book
User B → wait

Prevents double booking.

4. Payment Systems
Avoid duplicate payment

Lock ensures only one transaction updates wallet.