db.manapis.aggregate([{$group:{_id:'$$ROOT'}}])

db.manapis.aggregate([{$group:{_id:'$$ROOT' , pusher:{$push:'$name'}}}])

db.manapis.aggregate([{$group:{_id:'$age' , pusher:{$push:'$name'}}}])