🧠 4. Step 2 — In-Memory Store (HashMap)
// store.js
const store = new Map();

function set(key, value, ttl = null) {
  store.set(key, {
    value,
    expiresAt: ttl ? Date.now() + ttl : null,
  });
}

function get(key) {
  const data = store.get(key);

  if (!data) return null;

  if (data.expiresAt && Date.now() > data.expiresAt) {
    store.delete(key);
    return null;
  }

  return data.value;
}

function del(key) {
  return store.delete(key);
}

module.exports = { store, set, get, del };