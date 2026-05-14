2. Concurrency

Concurrency means:

Handling multiple tasks at same time efficiently.

NOT always parallel.

Real-Life Example

Chef cooking:

Rice cooking
while
cutting vegetables
while
boiling soup

One person managing many tasks.

Node.js Concurrency

Node.js uses:

Event Loop

It handles:

APIs
DB calls
timers
sockets

without blocking.

Example
setTimeout(() => console.log(1), 1000)

setTimeout(() => console.log(2), 500)

console.log(3)

Output:

3
2
1

Many operations managed concurrently.



Important Difference


| Concept     | Meaning                    |
| ----------- | -------------------------- |
| Concurrency | Manage many tasks          |
| Parallelism | Execute literally together |


Backend Scaling Example

Without concurrency:

1 request at a time

Server becomes slow.

With concurrency:

1000 requests managed efficiently