//First in first out important redis Important 


RPUSH queue "A"
RPUSH queue "B"
RPUSH queue "C"


Queue:

[A, B, C]

Remove from the left (front):

LPOP queue

Returns:

A

Queue becomes:

[B, C]

Next:

LPOP queue

Returns:

B

Queue becomes:

[C]


Your Example
let name = 'xxxx';
let key = 12345;

RPUSH(key, name); // add to end
LPOP(key);        // remove from front

Conceptually:

RPUSH -> insert at tail
LPOP  -> remove from head

This creates FIFO behavior.

