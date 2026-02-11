import reverseString from "./reverseString";

test('reverses a string', () => {
  expect(reverseString('hello')).toBe('olleh');
});