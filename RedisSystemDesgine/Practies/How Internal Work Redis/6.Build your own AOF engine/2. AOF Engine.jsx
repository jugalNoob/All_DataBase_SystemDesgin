🧾 2. AOF Engine (core of system)

This is the most important part.

// aof.js
const fs = require("fs");
const path = "./aof.log";

// Append command to file (RESP-like format simplified)
function append(command, args) {
  const line = JSON.stringify({ command, args });

  fs.appendFileSync(path, line + "\n");
}

module.exports = { append, path };




🧠 Why JSON instead of RESP?

To keep it simple.

Real Redis uses RESP binary format, but here we simulate same behavior.