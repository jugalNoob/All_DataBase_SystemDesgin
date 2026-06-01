db.manapis.aggregate([{$project:{fullname:{$toUpper:'$name'}}}])
db.manapis.aggregate([{$project:{fullname:{$toLower:'$name'}}}])
