let balance = 1000;

async function withdraw(amount) {
  const currentBalance = balance;

  await new Promise(resolve => setTimeout(resolve, 100));

  balance = currentBalance - amount;
}

withdraw(500);
withdraw(700);

setTimeout(() => {
  console.log(balance);
}, 200);





Step by Step

Both functions read:

balance = 1000

Request A:

1000 - 500 = 500

Request B:

1000 - 700 = 300

Whoever writes last wins.

Final value may be:

500

or

300

Both are wrong.