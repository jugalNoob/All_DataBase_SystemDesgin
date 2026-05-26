
import { pool } from '../../connect/pg.js';
export async function getAllUsers(req) {

  try {

    const {
      name = "",
      age = 0,
      page = 1,
      limit = 10
    } = req.query;

    const offset = (page - 1) * limit;

    const res = await pool.query(
      `SELECT id, name, age
       FROM users
       WHERE name ILIKE $1
       AND age > $2
       ORDER BY id ASC
       LIMIT $3
       OFFSET $4`,
      [
        `%${name}%`,
        Number(age),
        Number(limit),
        Number(offset)
      ]
    );

    return res.rows;

  } catch (err) {

    throw new Error(err.message);

  }
}





// http://localhost:3000/getuser?page=1&limit=5&name=jugal
// http://localhost:3000/getuser?page=1&limit=5
// // http://localhost:3000/getuser?name=Jugal&age=20
// // GET /users?name=ju&email=gmail&age=20


// export async function getAllUsers(req) {
//   try {

//     const {
//       name ,
//       age
//     } = req.query;



//     const res = await pool.query(
//       `SELECT id, name, age
//        FROM users
//        WHERE name ILIKE $1
//        AND age > $2
//        ORDER BY id ASC
//        LIMIT 20`,
//       [
//         `%${name}%`,
//         Number(age)
//       ]
//     );

//     return res.rows;

//   } catch (err) {
//     throw new Error(err.message);
//   }
// }




// import { pool } from '../../connect/pg.js';

// // GET /users?name=ju&email=gmail&age=20
// export async function getAllUsers(req) {
//   try {

//     const {
//       name ,
//       email ,
//       age
//     } = req.query;

//     const res = await pool.query(
//       `SELECT id, name, email, age
//        FROM users
//        WHERE name ILIKE $1
//     //    AND email ILIKE $2
//        AND age > $3
//        ORDER BY id ASC
//        LIMIT 20`,
//       [
//         `%${name}%`,
//         `%${email}%`,
//         Number(age)
//       ]
//     );

//     return res.rows;

//   } catch (err) {
//     throw new Error(err.message);
//   }
// }