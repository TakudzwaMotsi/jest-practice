export default function caesarCipher(str, shift) {
  if (typeof str !== 'string' || typeof shift !== 'number') {
    throw new TypeError('Input must be a string and shift must be a number');
  }     
    return str.split('').map(char => {      
        if (char >= 'a' && char <= 'z') {
            return String.fromCharCode((char.charCodeAt(0) - 97 + shift) % 26 + 97);
        }   
        if (char >= 'A' && char <= 'Z') {
            return String.fromCharCode((char.charCodeAt(0) - 65 + shift) % 26 + 65);
        }   
        return char;
    }).join('');
}   
