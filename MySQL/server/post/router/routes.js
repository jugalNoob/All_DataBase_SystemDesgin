// routes/users.js
import express from 'express';
const router = express.Router();
import { Postuser } from '../controller/post.js';
import { getAllUsers } from '../controller/get/Search.get.js';
// POST /users


router.post('/post', async (req, res) => {
  const { name, email, age } = req.body;

  try {
    const user = await Postuser(name, email, age);

    res.status(201).json(user);

  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
});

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
