Real Company Examples
E-commerce Discount
{
  price: 1200
}
$cond
discount: {
  $cond: {
    if: { $gte: ["$price", 1000] },
    then: "10%",
    else: "0%"
  }
}
User Membership
{
  orders: 25
}
$switch
Gold
Silver
Bronze

based on order count.

Chat Application
{
  unreadMessages: 15
}
$switch
0      → Offline
1-10   → Active
10+    → Highly Active
$cond vs $switch
$cond

