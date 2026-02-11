export default function analyzeArray(arr) {
  if (!Array.isArray(arr) || arr.length===0 || arr.some(item => typeof item !== 'number')) {
    throw new TypeError('Input must be an array of numbers');
  } 
    const average = arr.reduce((sum, num) => sum + num, 0) / arr.length;    
    const min = Math.min(...arr);    
    const max = Math.max(...arr);    
    const length = arr.length;    
    return { average, min, max, length };
}   
