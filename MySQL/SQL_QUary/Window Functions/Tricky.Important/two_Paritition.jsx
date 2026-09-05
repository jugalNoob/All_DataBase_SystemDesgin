Yes. Here you are using a window function
 with two partition columns:

ROW_NUMBER() OVER (
    PARTITION BY country, price
    ORDER BY age ASC
)

The important idea is:

PARTITION BY country, price creates a separate
group for every unique country + price combination.

Given your data:

name	price	age	country
jugalsharma	50000	37	GBRoad
jugalsharma	5000	23	India
jugalsharma	50000	24	janipur
jugalsharma	50000	31	janipur
jugalsharma	50000	38	Karala

Now PostgreSQL makes partitions.

Partition 1: GBRoad + 50000
GBRoad + 50000
└── age 37

Only one row, so:

ROW_NUMBER = 1
Partition 2: India + 5000
India + 5000
└── age 23

Again only one row:

ROW_NUMBER = 1
Partition 3: janipur + 50000

There are two rows with the same country and price:

janipur + 50000
├── age 24
└── age 31

Because you wrote:

ORDER BY age ASC

PostgreSQL sorts them:

24 → 1
31 → 2
Partition 4: Karala + 50000
Karala + 50000
└── age 38

So:

ROW_NUMBER = 1

Your result becomes approximately:

jugalsharma | price  | age | country | row_number
------------+--------+-----+---------+-----------
1           | 50000  | 37  | GBRoad  | 1
1           | 5000   | 23  | India   | 1
1           | 50000  | 24  | janipur | 1
2           | 50000  | 31  | janipur | 2
1           | 50000  | 38  | Karala  | 1
Why does janipur get 1, 2?

Because this:

PARTITION BY country, price

means:

(country = janipur AND price = 50000)

is one partition.

It does not mean:

partition by country
then separately partition by price

It means the combination of both columns identifies the partition.

Think of it like a compound key:

country + price

So:

janipur + 50000  → one group
janipur + 5000   → different group
India + 50000    → different group
India + 5000     → different group