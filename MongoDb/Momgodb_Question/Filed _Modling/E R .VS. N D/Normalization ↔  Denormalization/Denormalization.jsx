2. Denormalization

Now suppose your application frequently needs:

Order
+
User name
+
User email

If the data is normalized, you may need to fetch from two collections/tables.

So you might intentionally store:

{
  orderId: 1,
  userId: 1,
  userName: "Jugal",
  userEmail: "a@gmail.com",
  product: "Laptop"
}

Now the order already contains the user information.

This is denormalization.

orders
------------------------------------------------
orderId | userId | userName | userEmail | product
1       | 1      | Jugal    | a@gmail   | Laptop
2       | 1      | Jugal    | a@gmail   | Mouse

Data is duplicated, but reading can be easier/faster.