// 11 숫자형 - node lessons/11-숫자형/examples.js

console.log("0.1 + 0.2:", 0.1 + 0.2);
console.log("1/0:", 1 / 0);
console.log("typeof NaN:", typeof NaN);
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));
console.log("isNaN('x'):", isNaN("x"));

console.log("parseInt('10px'):", parseInt("10px", 10));
console.log("parseFloat('3.14em'):", parseFloat("3.14em"));
console.log("Number(''):", Number(""));
console.log("Number(' 12 '):", Number(" 12 "));

console.log("1e6:", 1e6);
const big = 123n;
console.log("BigInt 123n + 1n:", big + 1n);
