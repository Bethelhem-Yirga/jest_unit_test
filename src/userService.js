// In-memory "database"
let users = [];
let nextId = 1;

// fake delay to act like a real API/DB call
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

async function createUser(name) {
  await delay(10);
  if (!name || name.trim() === '') {
    throw new Error('name is required');
  }
  const user = { id: nextId++, name };
  users.push(user);
  return user;
}

async function getUser(id) {
  await delay(10);
  const user = users.find((u) => u.id === id);
  if (!user) {
    throw new Error('user not found');
  }
  return user;
}

async function getAllUsers() {
  await delay(10);
  return users;
}

// used by tests to reset state between tests
function _reset() {
  users = [];
  nextId = 1;
}

module.exports = { createUser, getUser, getAllUsers, _reset };