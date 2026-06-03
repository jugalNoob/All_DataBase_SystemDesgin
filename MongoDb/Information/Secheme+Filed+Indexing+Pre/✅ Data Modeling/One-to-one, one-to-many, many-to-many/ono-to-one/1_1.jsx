🧠 First: Your Schema Type
const userSchema = new mongoose.Schema({
  name: String,
  price: Number,
  age: Number,
  birthDate: Date,
  bloodGroup: String,
  email: String,
  hobbies: [String],
  country: String,
  bio: String,
  isEligible: Boolean,
  gender: String,
  date: Date
});


👉 This is a single collection (User)


👉 Most fields are simple attributes, not relationships

🔍 Now Identify Relationships
1️⃣ One-to-One (1:1)

👉 Fields like:

age, birthDate, email, bloodGroup, bio


✔️ These belong to only one user
✔️ So they are 1:1 relationship (embedded)

👉 Example:

User → Email (1:1)
User → BirthDate (1:1)

2️⃣ One-to-Many (1:N)

👉 This field:

hobbies: [String]


✔️ One user → Many hobbies
✔️ So:

👉 User → Hobbies = 1:N

🧠 Important Insight

Right now hobbies are:

["cricket", "music"]


👉 This is embedding (simple 1:N)

3️⃣ Many-to-Many (M:N)

❌ In your current schema → NOT PRESENT

👉 But if hobbies were separate collection:

User:
{
  _id: 1,
  name: "Jugal"
}

Hobby:
{
  _id: 101,
  name: "Cricket"
}


Then:

User:
{
  hobbyIds: [101, 102]
}

Hobby:
{
  userIds: [1, 2]
}


👉 This becomes M:N (Many users ↔ Many hobbies)

🔥 Final Mapping of Your Schema

| Field                 | Relationship Type |
| --------------------- | ----------------- |
| name, email, age, etc | 1:1               |
| hobbies (array)       | 1:N               |
| M:N                   | ❌ Not present     |


⚠️ Design Problem in Your Schema (VERY IMPORTANT 🔥)

👉 price inside user ❌
👉 User should NOT have price

Better design:

User → Orders → Products (price comes here)

🚀 Improved Design (Real-World)
User:
{
  _id,
  name,
  email
}

Order:
{
  userId,
  productId,
  price
}


👉 Now:

User → Orders = 1:N
Orders ↔ Products = M:N