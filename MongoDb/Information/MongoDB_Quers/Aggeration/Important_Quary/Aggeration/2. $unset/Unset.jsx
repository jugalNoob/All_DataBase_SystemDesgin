2. $unset

Removes one or more fields from the output.

Collection

{
    name:"Jugal",
    age:22,
    password:"123456",
    email:"abc@gmail.com"
}
Remove Password
db.users.aggregate([
    {
        $unset:"password"
    }
])

Output

{
    name:"Jugal",
    age:22,
    email:"abc@gmail.com"
}
Remove Multiple Fields
db.users.aggregate([
    {
        $unset:["password","email"]
    }
])

Output

{
    name:"Jugal",
    age:22
}
Real Project Example

Never send password to frontend.

db.users.aggregate([
    {
        $unset:[
            "password",
            "otp",
            "refreshToken"
        ]
    }
])