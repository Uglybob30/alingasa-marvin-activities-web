import { hello, helloName } from './display.js' ;
import { sum, times, minus, divide } from './compute.js';

hello();
helloName('Ikong');

console.log("The sum is", sum(1,2));
console.log("The times is", times(1,2));
console.log("The minus is", minus(1,2));
console.log("The divide is", divide(1,2));

