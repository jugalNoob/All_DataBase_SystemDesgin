4. $fill

After $densify, new documents contain empty fields.

Collection

[
 { day:1, sales:100 },

 { day:2 },

 { day:3, sales:300 }
]

Notice

Day 2

sales = null

Use $fill.

Fill with Constant
db.sales.aggregate([

{
$fill:{
output:{
sales:{
value:0
}
}
}
}

])

Output

{ day:1, sales:100 }

{ day:2, sales:0 }

{ day:3, sales:300 }
Fill Using Previous Value
db.sales.aggregate([
{
$fill:{
sortBy:{day:1},
output:{
sales:{
method:"locf"
}
}
}
}
])

locf means Last Observation Carried Forward.

Output

Day1 100

Day2 100

Day3 300
Linear Interpolation

Collection

[
 { day:1, temp:20 },

 { day:2 },

 { day:3, temp:40 }
]

Query

db.weather.aggregate([
{
$fill:{
sortBy:{day:1},
output:{
temp:{
method:"linear"
}
}
}
}
])

Output

Day1 20

Day2 30

Day3 40

MongoDB calculates the value between known points.

$densify + $fill Together

Collection

[
 { day:1, sales:100 },

 { day:4, sales:500 }
]

Aggregation

db.sales.aggregate([
{
$densify:{
field:"day",
range:{
step:1,
bounds:[1,4]
}
}
},
{
$fill:{
sortBy:{day:1},
output:{
sales:{
value:0
}
}
}
}
])

Output

[
 { day:1, sales:100 },

 { day:2, sales:0 },

 { day:3, sales:0 },

 { day:4, sales:500 }
]