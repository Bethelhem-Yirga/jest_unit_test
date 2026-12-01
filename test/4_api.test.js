const { fetchUser, getUserCallback } = require('../src/api');

// ─────────────────────────────────────────────
// EXERCISE 1: async/await  (you know this!)
// Expect fetchUser(1) to succeed, name is 'User1'
// ─────────────────────────────────────────────
test('EX1: fetchUser(1) works', async () => {
    const user = await fetchUser(1);
    expect(user).toMatchObject({ name: 'User1' });
    // OR you can do it in one line:
    // await expect(fetchUser(1)).resolves.toMatchObject({ name: 'User1' });
    // OR you can do it in one line with destructuring:
    // await expect(fetchUser(1)).resolves.toMatchObject({ name: 'User' + 1 });
  // TODO: await fetchUser(1), then check user.name is 'User1'
});

// ─────────────────────────────────────────────
// EXERCISE 2: .resolves
// Same thing, but using .resolves
// ─────────────────────────────────────────────
test('EX2: fetchUser(2) resolves', async () => {
    await expect(fetchUser(2)).resolves.toMatchObject({ name: 'User2' });
  // TODO: await expect(...).resolves.toMatchObject({ name: 'User2' })
});

// ─────────────────────────────────────────────
// EXERCISE 3: .rejects
// fetchUser(-1) should fail with 'bad id'
// ─────────────────────────────────────────────
test('EX3: fetchUser(-1) rejects', async () => {
    await expect(fetchUser(-1)).rejects.toThrow('bad id');
  // TODO: await expect(...).rejects.toThrow('bad id')
});

// ─────────────────────────────────────────────
// EXERCISE 4: done (callback style)
// getUserCallback gives back name 'Ada'
// ─────────────────────────────────────────────
test('EX4: getUserCallback works', (done) => {
    return getUserCallback((user) => {
        expect(user).toMatchObject({ name: 'Ada' });
        done();
    });
  // TODO: call getUserCallback, check name 'Ada', then call done()
});