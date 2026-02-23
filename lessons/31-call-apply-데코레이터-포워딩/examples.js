// 31 call/apply와 데코레이터, 포워딩 - node lessons/31-call-apply-데코레이터-포워딩/examples.js

function greet(prefix) {
  return prefix + " " + this.name;
}
const obj = { name: "Kim" };
console.log("call:", greet.call(obj, "Hello"));
console.log("apply:", greet.apply(obj, ["Hi"]));

const nums = [3, 1, 4];
console.log("Math.max.apply:", Math.max.apply(null, nums));
console.log("Math.max spread:", Math.max(...nums));

function logDecorator(fn) {
  return function () {
    console.log("before");
    const result = fn.apply(this, arguments);
    console.log("after");
    return result;
  };
}
const add = logDecorator(function (a, b) {
  return a + b;
});
console.log("decorated add(1,2):", add(1, 2));
