Why did you get 0 0 1?

This means:

The set "name" already contained "jugalshram", so nothing new was added.
The set "ame" already contained "jugalsharma", so nothing new was added.
The set "nme" did not contain "jugalshar", so it was added.
Example 1
await redisClient.sAdd("fruits", "apple");

Output:

1

The set becomes:

fruits = { apple }
Example 2

Run the same command again:

await redisClient.sAdd("fruits", "apple");

Output:

0

Because "apple" is already in the set. Sets do not allow duplicates.

Example 3
await redisClient.sAdd("fruits", "banana");

Output:

1

Now the set is:

fruits = { apple, banana }
Adding multiple values at once
await redisClient.sAdd("fruits", ["apple", "banana", "mango"]);

Suppose the set already contains "apple".

Output:

2

Why?

"apple" → already exists → 0
"banana" → new → 1
"mango" → new → 1

Total new members added = 2.




async function test() {
  try {
    let arr1 = "jugalshram"; // this is all ready exsite menaing 0 
    
    let arr2='jugalsharma'
     let arr3='jugalshar'
    let arr4='jugalsh'


    let ui = await redisClient.sAdd("name", arr1);
 let ui2 = await redisClient.sAdd("ame", arr2);
 let ui3 = await redisClient.sAdd("nme", arr3);
 let ui4 = await redisClient.sAdd("nm", arr3);
    console.log(ui, ui2 , ui3 , ui4);


  } catch (err) {
    console.log(err);
  }
}

test();

0 0 0 1


| Return value | Meaning                                                   |
| ------------ | --------------------------------------------------------- |
| `0`          | No new member was added (already existed).                |
| `1`          | One new member was added.                                 |
| `2`          | Two new members were added (when adding multiple values). |
| `n`          | `n` new unique members were added to the set.             |
