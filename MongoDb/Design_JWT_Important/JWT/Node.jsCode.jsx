17. Node.js JWT Scaling Example
Token Creation
import jwt from "jsonwebtoken";

const token = jwt.sign(
  { sub: user.id, role: user.role },


  PRIVATE_KEY,

  {
    algorithm: "RS256",

    expiresIn: "5m",

  }
);


Verification


jwt.verify(token, PUBLIC_KEY, {


  algorithms: ["RS256"],

  
});