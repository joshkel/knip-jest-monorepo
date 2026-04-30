const { add } = require('./index');

test('add sums two numbers', () => {
  expect(add(2, 3)).toBe(5);
});
