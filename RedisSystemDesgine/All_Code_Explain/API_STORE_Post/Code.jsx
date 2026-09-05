Exactly — you don't need to have the JSONPlaceholder data already in MongoDB.

If MongoDB is empty, make your server fetch JSONPlaceholder once, then insert those users into MongoDB.

Simple flow
JSONPlaceholder
      ↓
GET /import-users
      ↓
fetch()
      ↓
MongoDB
      ↓
GET /users
      ↓
Redis Cache
      ↓
MongoDB Query

For example, create an import controller:

import { RegisterGet } from "../../Query/Model/Student.js";

export const importUsers = async (req, res) => {
  try {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    await RegisterGet.deleteMany({});

    await RegisterGet.insertMany(users);

    return res.json({
      success: true,
      message: "Users imported successfully",
      count: users.length
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Import failed"
    });

  }
};

Then call:

GET /import-users

JSONPlaceholder gives you 10 users, and they will be inserted into MongoDB.

After that:

GET /users

can use your:

L1 NodeCache
      ↓
L2 Redis
      ↓
MongoDB

So JSONPlaceholder is only your initial/mock data source. Once imported, your REST API can work completely from MongoDB + Redis.

then i use this 

Yes — then use JSONPlaceholder as the initial data source.

If your MongoDB is empty, make one endpoint such as:

POST /users/import

It fetches:

https://jsonplaceholder.typicode.com/users

and stores those 10 users in MongoDB.

Then your normal API:

GET /users
GET /users?name=Leanne
GET /users?email=Sincere
GET /users?page=1&limit=5

works from MongoDB + Redis, not JSONPlaceholder.

For your project, the flow is:

JSONPlaceholder
      ↓
/users/import
      ↓
MongoDB
      ↓
GET /users
      ↓
L1 NodeCache
      ↓
L2 Redis
      ↓
MongoDB Query
      ↓
ETag
      ↓
Response

So yes, this is a good way to test your Redis + MongoDB query + caching + ETag REST API without manually creating data in MongoDB.