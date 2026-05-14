🔁 4. Core engine (SET/GET + AOF write)
// server.js
const net = require("net");
const { set, get, del } = require("./store");
const { append } = require("./aof");
const { parse } = require("./protocol");
const { replayAOF } = require("./replay");

// Restore data on startup
replayAOF();

const server = net.createServer((socket) => {
  socket.on("data", (data) => {
    const { command, args } = parse(data.toString());

    switch (command) {
      case "SET": {
        const [key, value] = args;

        set(key, value);
        append("SET", [key, value]); // 🔥 write to AOF

        socket.write("+OK\n");
        break;
      }

      case "GET": {
        const value = get(args[0]);
        socket.write(value ? value + "\n" : "NULL\n");
        break;
      }

      case "DEL": {
        del(args[0]);
        append("DEL", [args[0]]);
        socket.write("+OK\n");
        break;
      }

      default:
        socket.write("-ERR unknown command\n");
    }
  });
});

server.listen(6379, () => {
  console.log("Mini AOF DB running on port 6379");
});