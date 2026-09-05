MongoDB Example

Need new field

phone

Wrong

Stop application

Update all users

Restart

Correct

Step 1

Deploy new code

name

phone(optional)

Step 2

Background migration

db.users.updateMany(
{},
{
$set:{
phone:null
}
}
)

Step 3

Application handles both

Old Documents

New Documents

Step 4

Later

Phone becomes required.