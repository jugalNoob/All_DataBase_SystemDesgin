| Method             | Old messages | Restart behavior              | Production   |
| ------------------ | ------------ | ----------------------------- | ------------ |
| `XREAD` + `$`      | ❌ No         | Only new                      | Basic        |
| `XREAD` + `0-0`    | ✅ Yes        | Reads everything again        | Testing      |
| `XREAD` + saved ID | ✅ Yes        | Continue from saved ID        | Better       |
| `XREADGROUP`       | ✅ Yes        | Redis tracks pending messages | ⭐ Production |
