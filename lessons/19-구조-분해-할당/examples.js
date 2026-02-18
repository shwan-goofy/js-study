// 19 구조 분해 할당 - node lessons/19-구조-분해-할당/examples.js

const arr = [10, 20, 30];
const [first, second] = arr;
console.log("first:", first, "second:", second);

const [a, , c] = [1, 2, 3];
console.log("a:", a, "c:", c);

const [x, ...rest] = [1, 2, 3, 4];
console.log("x:", x, "rest:", rest);

const obj = { name: "Kim", age: 30 };
const { name, age } = obj;
console.log("name:", name, "age:", age);

const { name: n, age: ag = 0 } = { name: "Lee" };
console.log("n:", n, "ag:", ag);

function f({ a, b }) {
  return a + b;
}
console.log("f({a:1,b:2}):", f({ a: 1, b: 2 }));
