3. Command processor⚡ 3. Command processor
// protocol.js
function parse(input) {
  const parts = input.trim().split(" ");
  return {
    command: parts[0].toUpperCase(),
    args: parts.slice(1),
  };
}

module.exports = { parse };