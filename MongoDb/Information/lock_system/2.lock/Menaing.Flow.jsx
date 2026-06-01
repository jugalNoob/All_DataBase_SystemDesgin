Node.js Example

Without lock:

let balance = 1000;

async function withdraw(amount) {
  const current = balance;

  await new Promise(resolve =>
    setTimeout(resolve, 100)
  );

  balance = current - amount;
}

Problem:

Two requests read same balance

Race condition.

Simple Lock Example
let balance = 1000;
let lock = false;

async function withdraw(amount) {

  if (lock) {
    console.log("Waiting...");
    return;
  }

  lock = true;

  const current = balance;

  await new Promise(resolve =>
    setTimeout(resolve, 100)
  );

  balance = current - amount;

  lock = false;
}

Now only one request updates at a time.