// 28 객체로서의 함수와 기명 함수 표현식 - node lessons/28-객체로서의-함수-기명-함수-표현식/examples.js

function fn() {
  return 1;
}
fn.tag = "custom";
console.log("fn.tag:", fn.tag);
console.log("fn.name:", fn.name);

const factorial = function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
};
console.log("factorial(4):", factorial(4));
console.log("기명 표현식 name:", factorial.name);

const anonymous = function () {};
console.log("anonymous.name:", anonymous.name);
