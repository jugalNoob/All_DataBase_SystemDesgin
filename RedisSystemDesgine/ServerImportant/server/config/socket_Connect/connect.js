// const { Server } = require("socket.io");
// const Socket_io = require("../Socket/Socket"); // import logic


import { Server } from "socket.io";

import { Socket_io } from '../../controller/socket_Ranking+Sub/Sub_Socket.js'

export function initSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  // ✅ call ONCE (outside connection)
  Socket_io(io);

  io.on("connection", (socket) => {
    console.log(`🔥 Client connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`❌ Client disconnected: ${socket.id}`);
    });
  });

  return io;
}
