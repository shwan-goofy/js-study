// 32 함수 바인딩 - node lessons/32-함수-바인딩/examples.js

const user = {
  name: "Kim",
  say() {
    console.log("this.name:", this.name);
  },
};

user.say();
const sayRef = user.say;
sayRef();

const boundSay = user.say.bind(user);
boundSay();

function multiply(a, b) {
  return a * b;
}
const double = multiply.bind(null, 2);
console.log("double(5):", double(5));

const triple = multiply.bind(null, 3);
console.log("triple(4):", triple(4));
