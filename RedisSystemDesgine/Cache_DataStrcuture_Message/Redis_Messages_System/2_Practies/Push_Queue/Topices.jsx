
Interview Table

RPUSH + LPOP = Queue (FIFO)

LPUSH + RPOP = Queue (FIFO)

LPUSH + LPOP = Stack (LIFO)

RPUSH + RPOP = Stack (LIFO)


RPUSH  -> add right/end
LPUSH  -> add left/start

LPOP   -> remove left/start
RPOP   -> remove right/end



| Command | Meaning              |
| ------- | -------------------- |
| LPUSH   | Insert at beginning  | //this is unshift
| RPUSH   | Insert at end        | //this push 
| LPOP    | Remove first item    |
| RPOP    | Remove last item     |
| LRANGE  | Read items           |
| LLEN    | Count items          |
| LINDEX  | Get item by position |

