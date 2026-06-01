COMPLETE REAL SYSTEM EXAMPLE
Design: E-commerce Product System
Step 1: Entities
User
Product
Order
Cart
Payment
Step 2: Schema
Product {
  _id,
  name,
  price,
  stock
}
Step 3: Problem
Two users buy last item at same time
Step 4: Solution
Lock / transaction
or optimistic locking
or inventory reservation system
Step 5: Scale
Cache product details (Redis)
Partition orders by time
Kafka for order processing
🧠 HOW INTERVIEWER THINKS

They are NOT checking:

❌ syntax
❌ code

They check:

✔ Do you think in entities?
✔ Do you understand scale?
✔ Do you know consistency?
✔ Do you handle failures?
✔ Do you use caching correctly?