✅ 2. Compound index (multi-field index)

userSchema.index({ price: 1, age: 1 })

and

userSchema.index({ price: 1, age: 1, isEligible: 1, hobby: 1 })

✔ Meaning:

One index, multiple fields

Used in left-to-right order rule


Example:

(price)

(price, age)

(price, age, isEligible)


(price, age, isEligible, hobby)