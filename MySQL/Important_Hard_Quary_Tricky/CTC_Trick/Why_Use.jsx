Why use CTEs then?

CTEs become useful when your processing is more complicated:

users
  ↓
Filter
  ↓
Adult
  ↓
Calculate
  ↓
Final result

They make complex SQL easier to read, debug, and organize.