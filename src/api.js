// A fake "API" that finishes later (like a real network call)
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id < 0) {
        reject(new Error('bad id'));
      } else {
        resolve({ id, name: 'User' + id });
      }
    }, 100);
  });
}

// Callback-style function (old style, uses `done`)
function getUserCallback(cb) {
  setTimeout(() => cb({ id: 1, name: 'Ada' }), 50);
}

module.exports = { fetchUser, getUserCallback };