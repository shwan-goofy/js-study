// 23 재귀와 스택 - node lessons/23-재귀와-스택/examples.js

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log("factorial(5):", factorial(5));

function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
console.log("fib(6):", fib(6));

let calls = 0;
function countCalls(n) {
  calls++;
  if (n <= 0) return;
  countCalls(n - 1);
}
countCalls(3);
console.log("재귀 3단계 호출 횟수:", calls);

function sumRange(from, to) {
  if (from > to) return 0;
  return from + sumRange(from + 1, to);
}
console.log("sumRange(1,5):", sumRange(1, 5));
