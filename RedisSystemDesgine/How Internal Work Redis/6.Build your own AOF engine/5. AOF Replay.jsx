🔁 5. AOF Replay (CRASH RECOVERY SYSTEM)

This is what makes it “database-like”.

// replay.js
const fs = require("fs");
const { set, del } = require("./store");
const { path } = require("./aof");

function replayAOF() {
  if (!fs.existsSync(path)) return;

  const lines = fs.readFileSync(path, "utf-8").split("\n");

  for (const line of lines) {
    if (!line.trim()) continue;

    const { command, args } = JSON.parse(line);

    if (command === "SET") {
      set(args[0], args[1]);
    }

    if (command === "DEL") {
      del(args[0]);
    }
  }

  console.log("AOF replay completed");
}

module.exports = { replayAOF };
