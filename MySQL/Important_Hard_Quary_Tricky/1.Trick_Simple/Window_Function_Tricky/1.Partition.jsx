SELECT

    name,

    id,

    age,

    AVG(age) OVER(PARTITION BY NAME) AS jugal

    
FROM users;


1 jugal  age 30 
2 jugal  age 22 

age avg(30 , 20)


| id | name  | age |
| -- | ----- | --- |
| 1  | jugal | 30  |
| 2  | jugal | 20  |
| 3  | ram   | 40  |
| 4  | ram   | 60  |


Calculation:

For jugal:

(30 + 20) / 2 = 25

For ram:

(40 + 60) / 2 = 50




db.users.aggregate([
  {
    $setWindowFields: {
      partitionBy: "$name",
      output: {
        avgAge: {
          $avg: "$age"
        }
      }
    }
  }
])



:::::::::::::::::::::: Tricky Question ::::::::::::::::::::::



SELECT
    name,
    age,
    country,
    ROW_NUMBER() OVER (
        PARTITION BY country
        ORDER BY age DESC
    ) AS rank_in_country
FROM users;

| name | country | age |
| ---- | ------- | --- |
| A    | India   | 40  |
| B    | India   | 30  |
| C    | USA     | 50  |
| D    | USA     | 20  |


| name | country | age | rank_in_country |
| ---- | ------- | --- | --------------- |
| A    | India   | 40  | 1               |
| B    | India   | 30  | 2               |
| C    | USA     | 50  | 1               |
| D    | USA     | 20  | 2               |


