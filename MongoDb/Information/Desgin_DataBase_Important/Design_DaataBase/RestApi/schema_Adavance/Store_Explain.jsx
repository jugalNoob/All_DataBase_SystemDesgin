Example Document
{
  "name": "Jugal Sharma",
  "email": "jugal@gmail.com",
  "age": 24,
  "salary": 50000,

  "hobbies": [
    "Coding",
    "Reading",
    "Cricket"
  ],

  "tasks": [
    {
      "title": "Node API",
      "hours": 5,
      "completed": true
    },
    {
      "title": "Kafka",
      "hours": 2,
      "completed": false
    }
  ],

  "address": {
    "city": "Jammu",
    "state": "J&K",
    "country": "India",
    "pinCode": 180001
  },

  "gender": "Male",

  "processStatus": "processing",

  "paymentStatus": "paid",

  "isActive": true,

  "loginCount": 20,

  "tags": [
    "Node",
    "MongoDB",
    "Kafka"
  ],

  "skills": [
    {
      "name": "Node.js",
      "experience": 3
    },
    {
      "name": "MongoDB",
      "experience": 2
    }
  ],

  "company": "688f7a52c123456789abcdef"
}
Common enum values used in real projects
Order
enum: [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned"
]
Payment
enum: [
  "pending",
  "paid",
  "failed",
  "refunded"
]
User
enum: [
  "active",
  "inactive",
  "blocked",
  "deleted"
]
Kafka/Event Processing
enum: [
  "pending",
  "processing",
  "success",
  "failed",
  "retry"
]