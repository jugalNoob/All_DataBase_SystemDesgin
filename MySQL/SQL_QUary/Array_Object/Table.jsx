| Purpose                        | Query                                                |
| ------------------------------ | ---------------------------------------------------- |
| Find object by field           | `addresses @> '[{"city":"Delhi"}]'`                  |
| Find object by multiple fields | `addresses @> '[{"city":"Delhi","pincode":110001}]'` |
| Convert array to rows          | `jsonb_array_elements(addresses)`                    |
| Read a field                   | `addr->>'city'`                                      |
| Search with conditions         | `EXISTS (...)` using `jsonb_array_elements()`        |



addresses = [
  {
    "city": "Delhi",
    "pincode": 110001
  },
  {
    "city": "Mumbai",
    "pincode": 400001
  }
]