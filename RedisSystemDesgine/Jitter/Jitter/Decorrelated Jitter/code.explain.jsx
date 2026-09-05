2. Decorrelated Jitter

This is considered one of the best retry algorithms because it prevents synchronized retries while avoiding excessively large jumps.

Formula
delay = random(baseDelay, previousDelay × 3)

Maximum = maxDelay

Notice that it depends on the previous delay, not only the attempt number.

Code
function decorrelatedJitter(baseDelay, previousDelay, maxDelay) {

    const nextDelay =
        baseDelay +
        Math.random() * (previousDelay * 3 - baseDelay);

    return Math.floor(
        Math.min(nextDelay, maxDelay)
    );

}
Example
let delay = 100;

for (let i = 0; i < 5; i++) {

    delay = decorrelatedJitter(100, delay, 5000);

    console.log(delay);

}

Possible Output

217
561
932
1735
2878

Every run is different.

Step-by-step

Start

baseDelay =100

previousDelay =100

maxDelay =5000
First retry

Random between

100

and

100 ×3

300

Suppose

220

Delay becomes

220
Second retry

Now

previousDelay =220

Random between

100

and

660

Suppose

510

Delay becomes

510
Third retry

Random between

100

and

1530

Suppose

1200

Delay becomes

1200
Why is this better?

Normal exponential backoff:

100
200
400
800
1600
3200

The pattern is predictable.

Decorrelated Jitter:

100
220
510
1200
1800
2600
3400