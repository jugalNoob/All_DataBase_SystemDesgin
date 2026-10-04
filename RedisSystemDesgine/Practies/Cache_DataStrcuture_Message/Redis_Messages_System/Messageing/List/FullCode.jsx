xample

JavaScript:

const arr = [];

arr.push('A');     // RPUSH
arr.push('B');     // RPUSH
arr.unshift('X');  // LPUSH

console.log(arr);

Output:

['X', 'A', 'B']

Redis equivalent:

LPUSH jobs X
RPUSH jobs A
RPUSH jobs B

LRANGE jobs 0 -1

Output:

X
A
B
Queue Example (FIFO)

Redis:

RPUSH jobs A
RPUSH jobs B
RPUSH jobs C

LPOP jobs

JavaScript:

const arr = [];

arr.push('A');
arr.push('B');
arr.push('C');

const job = arr.shift();

console.log(job);

Output:

A

Remaining:

['B', 'C']

This is FIFO:

First In  -> A
First Out -> A
Stack Example (LIFO)

Redis:

RPUSH jobs A
RPUSH jobs B
RPUSH jobs C

RPOP jobs

JavaScript:

const arr = [];

arr.push('A');
arr.push('B');
arr.push('C');

const job = arr.pop();

console.log(job);

Output:

C

Remaining:

['A', 'B']

This is LIFO:

Last In  -> C
First Out -> C
Interview Shortcut
LPUSH  = unshift()
RPUSH  = push()

LPOP   = shift()
RPOP   = pop()

LLEN   = length
LINDEX = arr[index]

LRANGE = view/read array

If you remember JavaScript array methods, Redis List commands become much easier to understand.