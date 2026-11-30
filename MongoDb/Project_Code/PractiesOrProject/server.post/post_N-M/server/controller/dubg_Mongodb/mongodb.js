import mongoose from "mongoose";

export const debug = async (req, res) => {
  const connection = mongoose.connection;

  res.json({
    state: {
      code: connection.readyState,
      name: mongoose.STATES[connection.readyState]
    },

    host: connection.host,
    port: connection.port,
    name: connection.name,

    readyState: connection.readyState,

    collections: Object.keys(connection.collections)
  });
};



// {
//   "state": {
//     "code": 1,
//     "name": "connected"
//   },
//   "host": "127.0.0.1",
//   "port": 27017,
//   "name": "mydatabase",
//   "readyState": 1,
//   "collections": [
//     "manapis"
//   ]
// }