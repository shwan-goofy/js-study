// 05 new 연산자와 생성자 함수 - node lessons/05-new-연산자와-생성자-함수/examples.js

function User(name, age) {
  this.name = name;
  this.age = age;
}

const u1 = new User("Kim", 30);
const u2 = new User("Lee", 25);
console.log("u1:", u1.name, u1.age);
console.log("u2:", u2.name, u2.age);
console.log("u1 instanceof User:", u1 instanceof User);

function Product(title) {
  this.title = title;
  return { overridden: true };
}
const p = new Product("Book");
console.log("반환 객체가 있으면 그걸 반환:", p);
