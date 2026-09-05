| Query                                  | Works? | Purpose                                                                |
| -------------------------------------- | ------ | ---------------------------------------------------------------------- |
| `"timers.hours"`                       | ❌ No   | `timers` is an array, so MongoDB doesn't know which element to update. |
| `"timers.$.hours"`                     | ✅ Yes  | Update the **first matching** array element.                           |
| `"timers.$[].hours"`                   | ✅ Yes  | Update **all** array elements.                                         |
| `"timers.$[t].hours"` + `arrayFilters` | ✅ Yes  | Update **specific** array elements that match a condition.             |
