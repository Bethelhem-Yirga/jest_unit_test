// Remember to navigate up and into the src folder!
const createPlayer = require('../src/player');

describe('Player Profile System', () => {

  // 1. Testing Objects with toEqual
  test('should create a player object with the correct details', () => {
    const player = createPlayer('HeroX', 1);
    
    // We use toEqual here because player is an object!
    expect(player).toEqual({
      username: 'HeroX',
      level: 1,
      health: 100,
      inventory: ['wooden sword', 'potion'],
      experienceMultiplier: 1.3
    });
  });

  // 2. Testing Numbers and Decimals
  test('should verify correct player stats (numbers)', () => {
    const player = createPlayer('HeroX', 1);

    expect(player.health).toBe(100); // Exact match
    expect(player.level).toBeGreaterThan(0);
    expect(player.health).toBeLessThanOrEqual(100);

    // CRUCIAL: Using toBeCloseTo for floating-point decimals
    expect(player.experienceMultiplier).toBeCloseTo(1.3);
  });

  // 3. Testing Strings and Arrays
  test('should verify username structure and initial inventory', () => {
    const player = createPlayer('HeroX', 1);

    // Text matching using Regex
    expect(player.username).toMatch(/Hero/); 
    expect(player.username).not.toMatch(/Admin/);

    // Array matching
    expect(player.inventory).toContain('potion');
    expect(player.inventory).not.toContain('golden shield');
  });

  // 4. Testing Errors with toThrow
  test('should crash if no username is provided', () => {
    // Remember to wrap the crashing code inside an arrow function () =>
    expect(() => createPlayer('', 1)).toThrow('Username is required!');
  });

});
