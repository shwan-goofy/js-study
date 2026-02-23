// 24 나머지 매개변수와 전개 구문 - node lessons/24-나머지-매개변수-전개-구문/examples.js

function sum(first, ...rest) {
  let total = first;
  for (const n of rest) total += n;
  return total;
}
console.log("sum(1,2,3,4):", sum(1, 2, 3, 4));

function max(...args) {
  return Math.max(...args);
}
console.log("max(3,1,4,2):", max(3, 1, 4, 2));

const a = [1, 2, 3];
const b = [4, 5, 6];
console.log("concat spread:", [...a, ...b]);

const orig = { x: 1, y: 2 };
const copy = { ...orig };
copy.x = 99;
console.log("orig.x:", orig.x, "copy.x:", copy.x);

function three(a, b, c) {
  return a + b + c;
}
console.log("three(...[1,2,3]):", three(...[1, 2, 3]));
