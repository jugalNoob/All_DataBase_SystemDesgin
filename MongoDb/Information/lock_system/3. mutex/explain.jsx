Yes, Mutex is a type of Lock, but not every lock is a mutex.

Think of it like:

Vehicle
   ↓
Car

Similarly:

Lock
   ↓
Mutex

So a Mutex (Mutual Exclusion) is a specific lock that allows only one thread/process to enter a critical section at a time.

What is a Mutex?

Suppose:

Balance = 1000

Two requests arrive:

Request A
Request B

Mutex says:

Request A → Enter
Request B → Wait

After A finishes:

Request A → Exit

Request B → Enter

Only one request works on the shared resource at a time.



::::::::::::::::: -------------------:::::::::::::::::::::::::
Why Do We Need Mutex?

To prevent race conditions.

Without mutex:

A reads 1000
B reads 1000

A writes 500
B writes 300

Wrong result.

With mutex:

A reads 1000
A writes 500

B reads 500
B writes 0

Correct result.


