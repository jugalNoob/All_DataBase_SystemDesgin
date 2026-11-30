7. LFU
LFU = Least Frequently Used

Meaning:

Remove the key that is accessed the fewest times.

This is different from LRU.

LRU asks:

"When was this key last used?"

LFU asks:

"How many times has this key been used?"
8. LFU example

Suppose:

Product       Access count

iPhone        10,000
MacBook        5,000
Keyboard         100
Old mouse          2

Redis becomes full.

LFU says:

Old mouse ❌

because it has very low usage frequency.