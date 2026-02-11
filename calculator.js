export default function calculate(a, b, operator) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Inputs must be numbers');
  } 
    switch (operator) {     
        case '+':   
            return a + b;
        case '-':
            return a - b;       
        case '*':
            return a * b;       
        case '/':
            if (b === 0) {
                throw new Error('Cannot divide by zero');
            }
            return a / b;   
        default:
            throw new Error('Invalid operator');
    }   
}
    