import { logins } from "../../../model/login/student.js";
export const createOrder = async (req, res) => {
  try {
    const { name, email, updateEmail } = req.body;

    const bulk = await logins.bulkWrite([
      {
        insertOne: {
          document: {
            name,
            email
          }
        }
      },
      {
        updateOne: {
          filter: {
            name
          },
          update: {
            $set: {
              email: updateEmail
            }
          }
        }
      }
    ]);

    return res.status(200).json(bulk);

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: err.message
    });
  }
};