db.manapis.find({ name: /^a+/i })

Meaning:

^ = start of the string
a+ = one or more a

Matches ✅

abc
aaabc
aaa

Doesn't match ❌

bca
cat


2. Starts with zero or more a
db.manapis.find({ name: /^a*/ })

Meaning:

^ = start
a* = zero, one, or many a

Matches ✅

abc
aaabc
aaa
bca
cat

Why does bca match?

Because a* allows 0 as at the beginning.

So at the start of "bca":

bca
^
0 a's ✓

This regex matches almost every string, so it's rarely useful by itself.



3. Contains one or more digits
db.manapis.find({ phone: /\d+/ })
\d = digit (0-9)
+ = one or more

Matches ✅

9876543210
123abc
abc123
a1b2

Doesn't match ❌

abc
hello
4. Contains zero or more digits
db.manapis.find({ phone: /\d*/ })

Matches ✅

9876543210
123abc
abc
hello

Why?

Because if there are no digits, \d* can still match zero digits.

So this regex also matches almost everything.

Easy trick to remember
Symbol	Meaning	Example
*	0 or more	a* → "", a, aa, aaa
+	1 or more	a+ → a, aa, aaa (not empty)
Interview tip
* = optional (can be zero times).
+ = required at least once.