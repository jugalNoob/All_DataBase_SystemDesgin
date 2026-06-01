Simple Node.js Analogy

Bad code (can deadlock):

lock(A);
lock(B);

Another request:

lock(B);
lock(A);

Deadlock possible.

Good Code (Safe)

Always same order:

lock(A);
lock(B);

No deadlock.