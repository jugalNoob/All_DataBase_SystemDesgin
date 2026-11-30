But there is an important correction

If your goal is:

1 million users + 1% false-positive probability

don't simply use:

new BloomFilter(1000000, 7)

because the first parameter is not "number of users". It is the Bloom filter's bit-array size.

For a target of:

Expected users = 1,000,000
False positive rate = 1%

the approximate optimal values are:

bits ≈ 9,585,059
hash functions ≈ 7

So you can use approximately:

import pkg from "bloom-filters";

const { BloomFilter } = pkg;

const userBlooms = new BloomFilter(9585059, 7);

export default userBlooms;
Visual
             Bloom Filter
          ┌─────────────────┐
email ───►│ 9,585,059 bits  │
          │                 │
          │  hash #1        │
          │  hash #2        │
          │  hash #3        │
          │  ...            │
          │  hash #7        │
          └─────────────────┘
                   │
                   ▼
             ~1% false positive
             for ~1M items
Even better: calculate it

For:

n = 1,000,000
p = 0.01

Bloom filter formulas:

m = -(n × ln(p)) / (ln(2)²)

k = (m/n) × ln(2)

Which gives approximately:

m = 9,585,059 bits
k = 6.64

So round k to:

7 hash functions

Therefore:

const userBlooms = new BloomFilter(9585059, 7);
Your POST architecture