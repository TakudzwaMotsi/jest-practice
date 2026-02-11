import analyzeArray from "./analyzeArray";

test('analyzes an array of numbers', () => {
  const result = analyzeArray([1, 2, 3, 4, 5]);
  expect(result).toEqual({  
    average: 3,
    min: 1,
    max: 5,
    length: 5
  });
});

test('throws error for non-array input', () => {
  expect(() => analyzeArray('not an array')).toThrow('Input must be an array of numbers');
}); 
test('throws error for array with non-number elements', () => {
  expect(() => analyzeArray([1, 'two', 3])).toThrow('Input must be an array of numbers');
}); 
test('handles empty array', () => {
  expect(() => analyzeArray([])).toThrow('Input must be an array of numbers');
}); 
test('handles array with one number', () => {
  const result = analyzeArray([42]);
  expect(result).toEqual({  
    average: 42,
    min: 42,
    max: 42,
    length: 1
  });
}); 

