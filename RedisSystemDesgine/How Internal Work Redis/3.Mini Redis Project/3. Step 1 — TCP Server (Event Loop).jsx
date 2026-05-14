📡 3. Step 1 — TCP Server (Event Loop)

Node.js already gives us event-driven architecture (like Redis uses epoll).

// server.js
const net = require("net");
const { handleCommand } = require("./commands");

const server = net.createServer((socket) => {
  socket.on("data", async (data) => {
    const response = await handleCommand(data.toString());
    socket.write(response);
  });
});

server.listen(6379, () => {
  console.log("Mini Redis running on port 6379");
});


👉 This is your Redis “event loop”