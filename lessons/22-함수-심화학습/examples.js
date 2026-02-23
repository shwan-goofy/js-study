// 22 함수 심화학습 - node lessons/22-함수-심화학습/examples.js

function add(a, b) {
  return a + b;
}
console.log("add.name:", add.name);
console.log("add.length:", add.length);

const mul = function (a, b) {
  return a * b;
};
console.log("mul(3,4):", mul(3, 4));

function run(fn, x, y) {
  return fn(x, y);
}
console.log("run(add, 1, 2):", run(add, 1, 2));

function makeAdder(n) {
  return function (x) {
    return x + n;
  };
}
const add5 = makeAdder(5);
console.log("add5(10):", add5(10));

const iife = (function () {
  let count = 0;
  return function () {
    return ++count;
  };
})();
console.log("IIFE counter:", iife(), iife());
