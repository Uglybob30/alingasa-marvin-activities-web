import { isMinor, isAdult, isSenior } from './ageChecker.js';
import { isNegative, isZero , isPositive, isOdd, isEven } from './numberChecker.js';

const num = 55;

console.log("is Minor:",isMinor(num));
console.log("is Adult:",isAdult(num));
console.log("is Senior:",isSenior(num));

console.log("is Negative:", isNegative(num));
console.log("is Zero:", isZero(num));
console.log("is Positive:", isPositive(num));
console.log("is Odd:", isOdd(num));
console.log("is Even ", isEven(num));