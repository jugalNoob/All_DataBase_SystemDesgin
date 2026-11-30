
import express from "express";

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT || 3001);
const NODE_ID = process.env.NODE_ID || `server-${PORT}`;

// Configure the other servers.
const PEERS = (process.env.PEERS || "")
  .split(",")
  .filter(Boolean);

// Remember messages that this server has already received.
const seenMessages = new Set();

// Store the latest status information.
const nodes = new Map();

nodes.set(NODE_ID, {
  nodeId: NODE_ID,
  status: "healthy",
  lastSeen: Date.now(),
});

async function sendGossip(peer, message) {
  try {
    await fetch(`${peer}/gossip`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(2000),
    });
  } catch {
    console.log(`Could not contact ${peer}`);
  }
}

async function spreadGossip(message, excludePeer = "") {
  await Promise.all(
    PEERS
      .filter(peer => peer !== excludePeer)
      .map(peer => sendGossip(peer, message))
  );
}

// Receive gossip from another server.
app.post("/gossip", async (req, res) => {
  const message = req.body;

  if (!message.id || !message.nodeId || !message.status) {
    return res.status(400).json({ error: "Invalid message" });
  }

  if (seenMessages.has(message.id)) {
    return res.json({ received: true, duplicate: true });
  }

  seenMessages.add(message.id);

  nodes.set(message.nodeId, {
    nodeId: message.nodeId,
    status: message.status,
    lastSeen: Date.now(),
  });

  console.log("Gossip received:", message);

  // Forward the new information to other peers.
  await spreadGossip(message, message.sender);

  res.json({ received: true });
});

// See what this server knows about the cluster.
app.get("/nodes", (req, res) => {
  res.json([...nodes.values()]);
});

// Periodically share this server's status.
let counter = 0;

setInterval(() => {
  const message = {
    id: `${NODE_ID}-${++counter}`,
    nodeId: NODE_ID,
    sender: "",
    status: "healthy",
    timestamp: Date.now(),
  };

  seenMessages.add(message.id);
  nodes.set(NODE_ID, {
    nodeId: NODE_ID,
    status: "healthy",
    lastSeen: Date.now(),
  });

  spreadGossip(message);
}, 3000);

app.listen(PORT, () => {
  console.log(`${NODE_ID} listening on port ${PORT}`);
});


Step 3: Start three servers
Open three terminal windows.

Terminal 1:
NODE_ID=A PORT=3001 PEERS=http://localhost:3002,http://localhost:3003 node server.js


Terminal 2:
NODE_ID=B PORT=3002 PEERS=http://localhost:3001,http://localhost:3003 node server.js


Terminal 3:
NODE_ID=C PORT=3003 PEERS=http://localhost:3001,http://localhost:3002 node server.js


These commands work in a Unix-style shell, such as WSL or Linux. In Windows PowerShell, set the environment variables using $env:NODE_ID="A" and similar commands before running Node.
Step 4: Check the information
Open these URLs in your browser:
- http://localhost:3001/nodes
- http://localhost:3002/nodes
- http://localhost:3003/nodes
Each server should gradually learn about the others.

Important: This basic example demonstrates message propagation, not reliable failure detection. It also needs production safeguards, such as authentication, bounded message history, retry handling, and peer timeouts, before real deployment.