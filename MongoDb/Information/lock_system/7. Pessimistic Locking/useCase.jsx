| System                | Best Choice                 |
| --------------------- | --------------------------- |
| Wallet                | Pessimistic Lock            |
| Payment Gateway       | Pessimistic Lock            |
| Inventory (low stock) | Pessimistic Lock            |
| Social media likes    | Optimistic Lock             |
| Profile update        | Optimistic Lock             |
| Product catalog       | Read-heavy (no lock needed) |
