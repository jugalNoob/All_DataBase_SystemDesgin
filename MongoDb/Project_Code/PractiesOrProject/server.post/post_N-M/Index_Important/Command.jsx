:: Create Index ::::::::::::

db.manapis.createIndex({name:1})

db.manapis.createIndex({name:1 , age:1})


::  2 . getIndex How to Use 

db.manapis.createIndex({name:1 , age:1})
[
  { v: 2, key: { _id: 1 }, name: '_id_' },
  { v: 2, key: { age: 1 }, name: 'age_1' },
  { v: 2, key: { name: 1 }, name: 'name_1' },
  { v: 2, key: { name: 1, age: 1 }, name: 'name_1_age_1' }
]



db.manapis.getIndexKeys() //See key Only Explain 

[ { _id: 1 }, { age: 1 }, { name: 1 }, { name: 1, age: 1 } ]



db.manapis.getIndexSpecs()

:: 3 Drop Index ::::::

db.manapis.dropIndex('age_1')

db.manapis.dropIndexes()