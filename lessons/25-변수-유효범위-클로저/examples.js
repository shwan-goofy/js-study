// 25 변수의 유효범위와 클로저 - node lessons/25-변수-유효범위-클로저/examples.js

{
  const blockScoped = 1;
  console.log("blockScoped inside:", blockScoped);
}

function outer() {
  const secret = 42;
  return function inner() {
    return secret;
  };
}
const getSecret = outer();
console.log("클로저 getSecret():", getSecret());

function makeCounter() {
  let count = 0;
  return function () {
    return ++count;
  };
}
const counter = makeCounter();
console.log("counter:", counter(), counter(), counter());

function factory(prefix) {
  return function (x) {
    return prefix + ": " + x;
  };
}
const label = factory("Result");
console.log("label(10):", label(10));
