SELECT
    name,
    id,
    age,
    AVG(age) OVER() AS jugal
FROM users;


Average of all ages:

(30 + 20 + 40 + 60) / 4 = 37.5

| id | name  | age | avg_age |
| -- | ----- | --- | ------- |
| 1  | jugal | 30  | 37.5    |
| 2  | jugal | 20  | 37.5    |
| 3  | ram   | 40  | 37.5    |
| 4  | ram   | 60  | 37.5    |




//


db.users.aggregate([
  {
    $group: {
      _id: null,
      avgAge: { $avg: "$age" }
    }
  }
])