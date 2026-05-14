// routes/users.js
import express from 'express';
const router = express.Router();
import { Postuser } from '../controller/post.js';

// POST /users
router.post('/', async (req, res) => {
  const { name, email } = req.body;
  try {
    const user = await Postuser(name, email); // pass params
    res.status(201).json(user); // return inserted user
  } catch (err) {
    console.log(err)
    res.status(400).json({ error: err.message });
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
// router.get('/', async (req, res) => {
//   try {
//     const users = await getAllUsers();
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });


// export default router
