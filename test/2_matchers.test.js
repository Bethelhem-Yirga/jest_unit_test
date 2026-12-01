test('checking basic values and objects', () => {
  // Use toBe for regular values
  expect(2 + 2).toBe(4);
  expect('hello').toBe('hello');

  // Use toEqual for objects or arrays
  const data = { name: 'Alex' };
  expect(data).toEqual({ name: 'Alex' }); 
});

test('decimal addition', () => {
  const value = 0.1 + 0.2;
  // expect(value).toBe(0.3); <-- This will FAIL due to rounding math
  expect(value).toBeCloseTo(0.3); // <-- This PASSES
});

test('strings and arrays', () => {
  expect('Christoph').toMatch(/stop/); // Passes because "stop" is inside the name
  
  const shoppingList = ['milk', 'bread', 'eggs'];
  expect(shoppingList).toContain('milk'); // Passes
});

function checkAge(age) {
  if (age < 0) throw new Error('Invalid age!');
}

test('throws an error on negative age', () => {
  expect(() => checkAge(-5)).toThrow('Invalid age!');
});
