| Type | Push      | Pop      | Output    |
| ---- | --------- | -------- | --------- |
| FIFO | `lPush()` | `rPop()` | A → B → C |
| FIFO | `rPush()` | `lPop()` | A → B → C |
| LIFO | `lPush()` | `lPop()` | C → B → A |
| LIFO | `rPush()` | `rPop()` | C → B → A |
