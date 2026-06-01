Simple Node.js Example
let mutex = false;

async function withdraw(amount) {

  if (mutex) {
    console.log("Wait...");
    return;
  }

  mutex = true;

  balance -= amount;

  mutex = false;
}

Conceptually:

mutex = true

means:

Resource Locked


