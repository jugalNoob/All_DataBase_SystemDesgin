🧠 What is a MongoDB Schema (Mongoose)?

A schema defines:
👉 how your data is structured in MongoDB
👉 like a blueprint for documents

Example:

const UserSchema = new mongoose.Schema({
  name: String,
  age: Number
});

🧾 ALL COMMON SCHEMA FIELDS (IMPORTANT)
1. 🔤 Basic Field Types

These define the type of data

name: String
age: Number
isActive: Boolean
createdAt: Date
tags: Array
meta: Object

Meaning:
String → text
Number → integer/float
Boolean → true/false
Date → timestamp
Array → list
Object → nested JSON