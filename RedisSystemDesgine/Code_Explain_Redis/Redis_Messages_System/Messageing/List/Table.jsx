
Interview Table


| Command | Meaning              |
| ------- | -------------------- |
| LPUSH   | Insert at beginning  | //this is unshift
| RPUSH   | Insert at end        | //this push 
| LPOP    | Remove first item    |
| RPOP    | Remove last item     |
| LRANGE  | Read items           |
| LLEN    | Count items          |
| LINDEX  | Get item by position |






| Redis    | JavaScript Similarity |
| -------- | --------------------- |
| LPUSH   | Insert at beginning  | //this is unshift
| RPUSH   | Insert at end        | //this push 
| `LRANGE` | `console.log(arr)` 👀 |
| `LPOP`   | `arr.shift()` 🏃      |
| `RPOP`   | `arr.pop()` 🏃        |
| `LLEN`   | `arr.length`          |
| `LINDEX` | `arr[index]`          |







| Redis Command     | JavaScript Equivalent               | Meaning                   |
| ----------------- | ----------------------------------- | ------------------------- |
| `LPUSH`           | `arr.unshift(item)`                 | Add item at the beginning |
| `RPUSH`           | `arr.push(item)`                    | Add item at the end       |
| `LPOP`            | `arr.shift()`                       | Remove first item         |
| `RPOP`            | `arr.pop()`                         | Remove last item          |
| `LRANGE key 0 -1` | `console.log(arr)` or `arr.slice()` | View items                |
| `LLEN`            | `arr.length`                        | Count items               |
| `LINDEX key n`    | `arr[n]`                            | Get item by index         |







| Pattern      | Commands       | Behavior            |
| ------------ | -------------- | ------------------- |
| Queue (FIFO) | `RPUSH + LPOP` | First In, First Out |
| Queue (FIFO) | `LPUSH + RPOP` | First In, First Out |
| Stack (LIFO) | `RPUSH + RPOP` | Last In, First Out  |
| Stack (LIFO) | `LPUSH + LPOP` | Last In, First Out  |








| Use Case           | Redis Data Type |
| ------------------ | --------------- |
| JWT Token          | String          |
| User Profile       | Hash            |
| Email Queue        | List            |
| Notification Queue | List            |
| Chat Room Users    | Set             |
| Game Leaderboard   | Sorted Set      |
| Live Notifications | Pub/Sub         |
| Event Streaming    | Stream          |




