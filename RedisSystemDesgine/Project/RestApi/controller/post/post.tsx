
import { Request, Response } from "express";

const postusers = (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    const users = { name, email };

    res.send(users);
  } catch (error) {
    console.log(error);
  }
};


::::::::::::::::::::::::::::::::::::::::::::::::::
import { Request, Response } from "express";

interface UserBody {
  name: string;
  email: string;
}

const postusers = (req: Request<{}, {}, UserBody>, res: Response) => {
  try {
    const { name, email } = req.body;

    const users = {
      name,
      email,
    };

    res.send(users);
  } catch (error) {
    console.log(error);
  }
};

export default postusers;