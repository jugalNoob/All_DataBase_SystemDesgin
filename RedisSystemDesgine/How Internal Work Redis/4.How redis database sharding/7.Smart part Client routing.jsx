⚡ 7. Smart part: Client-side routing

Redis Cluster clients (smart clients):

✔ store slot → node mapping
✔ update it automatically
✔ redirect if wrong node (MOVED response)

Example redirect:
Client → Node B
Node B → "MOVED 42 Node A"
Client → Node A
