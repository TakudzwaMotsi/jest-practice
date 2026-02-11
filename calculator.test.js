import calculate from "./calculator";

test('adds two numbers', () => {
  expect(calculate(2, 3, '+')).toBe(5);
});

test('subtracts two numbers', () => {
  expect(calculate(5, 2, '-')).toBe(3);
});     
test('multiplies two numbers', () => {
  expect(calculate(4, 3, '*')).toBe(12);
});

test('divides two numbers', () => {
  expect(calculate(10, 2, '/')).toBe(5);
});     
test('throws error for invalid operator', () => {
  expect(() => calculate(2, 3, '%')).toThrow('Invalid operator');
});

test('throws error for non-number inputs', () => {
  expect(() => calculate('a', 3, '+')).toThrow('Inputs must be numbers');
  expect(() => calculate(2, 'b', '-')).toThrow('Inputs must be numbers');
});         
test('throws error for division by zero', () => {
  expect(() => calculate(10, 0, '/')).toThrow('Cannot divide by zero');
});

