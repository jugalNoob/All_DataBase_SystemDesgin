⚙️ 1. In-memory database
// store.js
const store = new Map();

function set(key, value) {
  store.set(key, value);
}

function get(key) {
  return store.get(key) || null;
}

function del(key) {
  return store.delete(key);
}

module.exports = { store, set, get, del };
