⚡ 7. Step 5 — Command Engine
// commands.js
const { set, get, del } = require("./store");
const { parse } = require("./protocol");
const { startTTLWatcher } = require("./ttl");

startTTLWatcher();

async function handleCommand(input) {
  const { command, args } = parse(input);

  switch (command) {
    case "SET": {
      const [key, value, ttl] = args;
      set(key, value, ttl ? Number(ttl) : null);
      return "+OK\n";
    }

    case "GET": {
      const value = get(args[0]);
      return value ? `+${value}\n` : "$nil\n";
    }

    case "DEL": {
      del(args[0]);
      return "+OK\n";
    }

    default:
      return "-ERR unknown command\n";
  }
}

module.exports = { handleCommand };