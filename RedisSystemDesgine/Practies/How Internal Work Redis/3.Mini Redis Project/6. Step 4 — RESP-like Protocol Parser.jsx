📦 6. Step 4 — RESP-like Protocol Parser

Redis uses RESP (Redis Serialization Protocol). We simplify it:

Input example:
SET name Jugal
GET name

// protocol.js
function parse(input) {
  const parts = input.trim().split(" ");
  return {
    command: parts[0].toUpperCase(),
    args: parts.slice(1),
  };
}

module.exports = { parse };