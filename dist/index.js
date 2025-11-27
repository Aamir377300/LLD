"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Typescript Session");
let value2 = 20;
let value = "abc";
let value3 = true;
let value4 = [1, 2, 3];
function mult(a, b, c) {
    // return a*b
    console.log(a * b * c);
}
mult(1, 2, 3);
// console.log(mult(1,2,3))
// console.log(mult(1,"two"))
let userId = "msu01";
console.log(userId);
// ----------------
// for multiple sum
function sum(...nums) {
    return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4, 5, 6));
