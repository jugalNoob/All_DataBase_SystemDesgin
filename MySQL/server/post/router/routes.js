// routes/users.js
import express from 'express';
const router = express.Router();
import {  createUser  } from '../controller/Join.Post/Post.join.js';
import {createMessage} from '../controller/Join.Post/message.Join.js'
import { getAllUsers } from '../controller/get/Search.get.js';
// POST /users
import {test} from '../controller/get/Simple_Search.js'
import {testjoin} from '../controller/get/Join.get.js'


router.get('/get' , test)
router.get('/join' , testjoin)
router.post('/message', async (req, res) => {
  const { from_user_id, to_user_id, message } = req.body;

  try {
    const result = await createMessage(
      from_user_id,
      to_user_id,
      message
    );

    res.status(201).json(result);

  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
});

///Post user start row class 




router.post("/post", async (req, res) => {
    console.log(req.body); // <-- Add this
  const {
    name,
    age,
    country,
    price,
    hobbies,
    addresses
  } = req.body;

  try {
    const user = await createUser(
      name,
      age,
      country,
      price,
      hobbies,
      addresses
    );


    console.log(user)
console.log(hobbies); // ['Coding', 'Cricket']
console.log(addresses)
console.log(Array.isArray(hobbies)); // true

console.log('PARAMS:', [name, age, country, price, hobbies, JSON.stringify(addresses)]);


    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
});

/////////////// ------------------------------------->>

router.get('/getuser', async (req, res) => {
  try {

    const users = await getAllUsers(req);

    res.json(users);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
});


export default router;



// // routes/users.js

// import express from 'express'

// const router = express.Router();

// import {Postuser} from '../controller/post.js'


// // POST /users
// router.post('/', async (req, res) => {
//   const { name, email } = req.body;
//   try {
//     const user = await Postuser(name, email);
//     console.log(user)
//     res.status(201).json(user);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // GET /users

// export default router
