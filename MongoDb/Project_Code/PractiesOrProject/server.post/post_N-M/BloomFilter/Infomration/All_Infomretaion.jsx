5. Understand the important part

Suppose MongoDB contains:

alice@gmail.com
bob@gmail.com
john@gmail.com

And Bloom Filter contains:

alice@gmail.com
bob@gmail.com
john@gmail.com

Now login:

bob@gmail.com

Bloom:

userBloom.has("bob@gmail.com")

returns:

true

So we continue:

Bloom
  │
  │ true
  ▼
MongoDB
  │
  ▼
findOne()

Now:

daniel@gmail.com

Bloom:

userBloom.has("daniel@gmail.com")

returns:

false

Therefore:

Bloom
  │
  │ false
  ▼
STOP

We don't execute:

User.findOne(...)

That's the performance benefit.


7. Your BloomFilter.create() code

You wrote:

const items = ['alice', 'bob'];

const errorRate = 0.04;

filter = BloomFilter.create(
  items.length,
  errorRate
);

There is another issue.

You create the filter:

filter = BloomFilter.create(items.length, errorRate);

but you don't add the items afterward.

You need:

const items = ['alice', 'bob'];

const filter = BloomFilter.create(
  items.length,
  0.04
);

for (const item of items) {
  filter.add(item);
}

Then:

console.log(filter.has("alice"));
// true

console.log(filter.has("bob"));
// true

console.log(filter.has("daniel"));
// probably false
8. Very important problem: server restart

Your current Bloom Filter is stored in Node.js memory.

For example:

Node.js
   │
   └── Bloom Filter
         │
         ├── alice
         ├── bob
         └── john

If Node.js restarts:

Node.js crashes
     │
     ▼
Memory destroyed
     │
     ▼
Bloom Filter destroyed

MongoDB still contains:

alice
bob
john

but your Bloom Filter is empty.

Therefore production applications usually rebuild the Bloom Filter when the application starts.