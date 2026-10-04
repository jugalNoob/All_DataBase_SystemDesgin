import {Login } from '../../model/mongodb/Login/login.js'

export const postusers =async (req, res) => {
  try {
    const { name, email } = req.body;

    const users = { name, email };
    console.log(users)

    const userpost=await Login.create({name , email})


    res.send(userpost);
  } catch (error) {
    console.log(error);
  }
};

