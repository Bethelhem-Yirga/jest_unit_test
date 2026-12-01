function createPlayer(username, level) {
  if (!username) {
    throw new Error('Username is required!');
  }

  return {
    username: username,
    level: level,
    health: 100,
    inventory: ['wooden sword', 'potion'],
    experienceMultiplier: 1.1 + 0.2 // Results in 1.3
  };
}

module.exports = createPlayer;
