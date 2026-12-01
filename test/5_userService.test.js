const {
  createUser,
  getUser,
  getAllUsers,
  _reset,
} = require('../src/userService');

// ── SETUP / TEARDOWN ──
// Fresh "database" before EVERY test so tests don't leak into each other
beforeEach(() => {
  _reset();
});

// ── TESTS ──

test('createUser creates a user', async () => {
  const user = await createUser('Ada');
  expect(user).toMatchObject({ id: 1, name: 'Ada' });
});

test('createUser rejects when name is empty', async () => {
  await expect(createUser('')).rejects.toThrow('name is required');
});

test('getUser returns the right user', async () => {
  await createUser('Ada');
  const user = await getUser(1);
  expect(user.name).toBe('Ada');
});

test('getUser rejects when user does not exist', async () => {
  await expect(getUser(999)).rejects.toThrow('user not found');
});

test('getAllUsers starts empty for each test (thanks to beforeEach)', async () => {
  const users = await getAllUsers();
  expect(users).toHaveLength(0);   // clean slate!
});

test('getAllUsers returns all created users', async () => {
  await createUser('Ada');
  await createUser('Bob');
  const users = await getAllUsers();
  expect(users).toHaveLength(2);
  expect(users.map((u) => u.name)).toEqual(['Ada', 'Bob']);
});