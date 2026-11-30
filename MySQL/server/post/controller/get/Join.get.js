import { pool } from '../../connect/pg.js';

export const testjoin = async (req, res) => {

  const age = Number(req.query.age);

const name=req.query.name



  try {

    const tool = await pool.query(
        `


SELECT p.*, u.name
FROM public.payments AS p
JOIN public.users AS u
ON p.user_id = u.id
where p.status ='SUCCESS'
`
    );

    res.send(tool.rows);
  } catch (error) {
    console.log(error);
    res.status(500).send("Internal Server Error");
  }
};


//1.
// export const testjoin = async (req, res) => {

//   const age = Number(req.query.age);

// const name=req.query.name



//   try {

//     const tool = await pool.query(
//         `
//     SELECT *
// FROM public.payments AS p
// JOIN public.users AS u
// ON p.user_id = u.id;
// `
//     );

//     res.send(tool.rows);
//   } catch (error) {
//     console.log(error);
//     res.status(500).send("Internal Server Error");
//   }
// };