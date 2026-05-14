db.manapis.aggregate([
  {
    $project: {
      names: {
        $map: {
          input: "$hobbies",
          as: "hh",
          in: { $toUpper: "$$hh" }
        }
      }
    }
  }
])









🧠 Now understand hh and $$hh
🔹 as: "hh"

👉 This is just a variable name

It means:

“Each element of the array will be called hh”

Example:

hobbies: ["cricket", "music"]


Becomes internally:

hh = "cricket"
hh = "music"



| Syntax | Meaning                   |
| ------ | ------------------------- |
| `hh`   | just a name (definition)  |
| `$$hh` | actual value of that name |



Step 2: as: "hh"

Each element becomes:

hh = "cricket"
hh = "music"

Step 3: in
$toUpper: "$$hh"

Output:
names: ["CRICKET", "MUSIC"]

⚡ Golden Rule (VERY IMPORTANT)


| Type       | Meaning                |
| ---------- | ---------------------- |
| `hh`       | variable name (alias)  |
| `$$hh`     | value of that variable |
| `$hobbies` | field in document      |



🚀 One-line interview answer

👉 $map uses as to define a variable, and $$variable is used to access its value inside the expression.

💡 Pro tip

You can name it anything:

as: "x"


Then:

$$x


Same thing.