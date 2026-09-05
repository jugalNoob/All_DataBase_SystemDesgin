Query
db.sales.aggregate([
    {
        $densify:{
            field:"day",
            range:{
                step:1,
                bounds:[1,6]
            }
        }
    }
])

Output

{ day:1, sales:100 }

{ day:2 }

{ day:3, sales:200 }

{ day:4 }

{ day:5 }

{ day:6, sales:400 }

MongoDB automatically creates missing values.

Time Example

Collection

[
 { date: ISODate("2026-07-01"), sales:100 },

 { date: ISODate("2026-07-03"), sales:250 }
]

Query

db.sales.aggregate([
    {
        $densify:{
            field:"date",
            range:{
                step:1,
                unit:"day",
                bounds:"full"
            }
        }
    }
])

Output

1 July

2 July ← Created

3 July
Real Chat Example

Messages

1 July

2 July

5 July

Need every day for analytics.

$densify

Creates

1

2

3

4

5