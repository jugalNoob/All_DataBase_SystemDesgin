MongoDB Write Path
Node.js API
     |
     v
MongoDB Primary
     |
     +------ Journal
     |
     +------ Secondary 1
     |
     +------ Secondary 2

With:

{
  w:"majority",
  j:true
}

MongoDB waits for:

Primary write
Journal write
Majority replication

Then:

{
  acknowledged:true
}