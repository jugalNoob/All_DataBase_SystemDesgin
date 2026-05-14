1️⃣ When to use Normalization (Reference Scheme)

Use Normalization when:

Data changes frequently – avoids updating in multiple places.
Storage matters – avoids duplicated data.
Complex relationships – like many-to-many.
Consistency is important – e.g., transactions, banking, e-commerce orders.

Example projects:

Banking system – accounts, transactions
E-commerce backend – users, orders, products
Enterprise apps – HR, payroll, inventory

Key point: Reads might be slightly slower (need $lookup), but data is clean and consistent.


