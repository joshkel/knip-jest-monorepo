const { multiply } = require('./index');

test('multiply multiplies two numbers', () => {
  expect(multiply(4, 3)).toBe(12);
});
