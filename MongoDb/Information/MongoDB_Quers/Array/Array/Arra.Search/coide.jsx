db.manapis.find({hobbies:{$in:['reboot' , 'firewall']}})
db.manapis.find({hobbies:{$all:['reboot' , 'firewall']}})
db.manapis.find({hobbies:{$eq:['reboot' , 'firewall']}})
db.manapis.find({hobbies:{$ne:['reboot' , 'firewall']}})