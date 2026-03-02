// 39 프로토타입 메서드와 __proto__가 없는 객체 - node lessons/39-프로토타입-메서드와-__proto__가-없는-객체/examples.js

// Object.create(proto)로 상속 구현
const animal = {
  breathe() {
    console.log(`${this.name}이(가) 숨을 쉰다`);
  },
};

const dog = Object.create(animal);
dog.name = "멍멍이";
dog.bark = function () {
  console.log("왈왈!");
};

dog.breathe(); // 프로토타입에서 상속
dog.bark();

console.log("dog의 프로토타입:", Object.getPrototypeOf(dog) === animal); // true

// Object.create(null) - 프로토타입 없는 순수 사전 객체
const dict = Object.create(null);
dict["__proto__"] = "이 값은 안전하게 저장됨"; // 일반 객체였다면 프로토타입이 바뀔 위험
dict["name"] = "사전";
console.log("dict.__proto__:", dict["__proto__"]); // 이 값은 안전하게 저장됨
console.log("dict의 프로토타입:", Object.getPrototypeOf(dict)); // null

// 일반 객체에서 __proto__ 키 사용 시 위험 예시
const normal = {};
// normal["__proto__"] = { hacked: true }; // 이렇게 하면 프로토타입이 교체됨!
// 대신 Map을 쓰거나 Object.create(null)을 쓰는 것이 안전

// 객체 복사: Object.create + Object.getOwnPropertyDescriptors
const original = { a: 1, b: 2 };
const clone = Object.create(
  Object.getPrototypeOf(original),
  Object.getOwnPropertyDescriptors(original)
);
console.log("clone:", clone);
console.log("clone === original:", clone === original); // false (별도 객체)

// Object.setPrototypeOf (성능 이유로 비권장, 예시 목적)
const base = { type: "base" };
const child = { name: "child" };
Object.setPrototypeOf(child, base);
console.log("child.type:", child.type); // base에서 상속
