import caesarCipher from "./caesarCipher";

test('shifts letters in a string by a given number', () => {
  expect(caesarCipher('abc', 1)).toBe('bcd');
  expect(caesarCipher('xyz', 2)).toBe('zab');
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('handles non-alphabetic characters correctly', () => {
  expect(caesarCipher('123!@#', 5)).toBe('123!@#');
  expect(caesarCipher('Hello, World!', 0)).toBe('Hello, World!');
});     
test('throws error for invalid input types', () => {
  expect(() => caesarCipher(123, 1)).toThrow('Input must be a string and shift must be a number');
  expect(() => caesarCipher('abc', '1')).toThrow('Input must be a string and shift must be a number');
}); 

test('handles large shift values', () => {
  expect(caesarCipher('abc', 27)).toBe('bcd');
  expect(caesarCipher('xyz', 28)).toBe('zab');
  expect(caesarCipher('Hello, World!', 29)).toBe('Khoor, Zruog!');
}); 
