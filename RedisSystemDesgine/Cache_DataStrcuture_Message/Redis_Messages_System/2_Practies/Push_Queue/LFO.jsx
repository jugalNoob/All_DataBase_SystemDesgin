LPUSH start 

LYour Example
let name = 'xxxx';
let key = 12345;

LPUSH(key, name); // add to start
RPOP(key);        // remove from end

Conceptually:

RPUSH -> insert at tail
LPOP  -> remove from head

This creates FIFO behavior.
