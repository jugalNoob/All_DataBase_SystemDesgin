🧠 What is RESP Protocol?

RESP stands for:

REdis Serialization Protocol

It is the wire protocol used by Redis to communicate between client and server.

Think of it as:

“How Redis understands messages sent over TCP”

⚙️ 1. Why RESP exists?

Redis is a TCP server. So it needs a format to:

✔ send commands
✔ send responses
✔ stay fast + simple to parse

So instead of JSON or HTTP, Redis uses RESP because:

very lightweight
easy to parse in C
no complex parsing overhead
supports binary-safe data
📦 2. Simple idea

When you type:

SET name Jugal


RESP converts it into:

*3
$3
SET
$4
name
$5
Jugal

🧩 3. RESP structure rules

RESP has 5 main data types:

🔴 1. Simple String
+OK


Meaning:

success response
🔴 2. Error
-ERR unknown command


Meaning:

something failed
🔴 3. Integer
:100


Meaning:

numeric response
🔴 4. Bulk String
$5
Hello


Meaning:

string with length (5 chars)
🔴 5. Array (MOST IMPORTANT)
*3
$3 SET
$4 name
$5 Jugal


Meaning:

array of 3 elements
used for commands
🧠 4. Real command breakdown
Command:
SET name Jugal

RESP format:
*3          → array of 3 parts
$3 SET      → command
$4 name     → key
$5 Jugal    → value

⚡ 5. Why arrays are used for commands?

Because Redis wants:

✔ structured input
✔ fast parsing
✔ no ambiguity

So every command is always:

[command, key, value]

🔁 6. Response example
Command:
GET name

Response:
$5
Jugal


OR if not found:

$-1   (null bulk string)

🧠 7. Why RESP is powerful?
| Feature     | RESP      | JSON    |
| ----------- | --------- | ------- |
| Speed       | Very fast | slower  |
| Parsing     | simple    | complex |
| Binary safe | yes       | no      |
| Overhead    | low       | high    |



⚙️ 8. How Redis uses RESP internally

Inside Redis:

Client → RESP request → Parser → Command execution → RESP response


Flow:

Step 1: receive raw TCP bytes
*3\r\n$3\r\nSET\r\n...

Step 2: parse into array
["SET", "name", "Jugal"]

Step 3: execute command
store.set(...)

Step 4: convert response back to RESP
+OK

🧪 9. Mini RESP parser (Node.js)

Here is a simple version:

function parseRESP(data) {
  const lines = data.toString().split("\r\n");

  const result = [];
  for (let line of lines) {
    if (line.startsWith("$") || line.startsWith("*")) continue;
    if (line) result.push(line);
  }

  return result;
}

🚀 10. Simple RESP encoder (response)
function encodeSimpleString(str) {
  return `+${str}\r\n`;
}

function encodeBulkString(str) {
  return `$${str.length}\r\n${str}\r\n`;
}

function encodeError(msg) {
  return `-${msg}\r\n`;
}

🧠 11. Mental model

Think RESP as:

HTTP for Redis (but much simpler and faster)


But instead of:

GET /api/user?id=1


Redis uses:

*3
$3 GET
$4 user
$1 1

🔥 12. One-line interview answer

RESP (Redis Serialization Protocol) is a lightweight, binary-safe, array-based protocol used by Redis to encode commands and responses over TCP in a fast and simple format.

🚀 If you want next level

I can show you:

🔥 Option A

👉 
Build full RESP parser in Node.js (real Redis-like)

🔥 Option B

👉 
Connect your Redis-clone cluster to real TCP sockets using RESP

🔥 Option C

👉 
How Redis pipelining works on top of RESP

Just tell 👍