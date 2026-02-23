// 36 프로토타입 상속 - node lessons/36-프로토타입-상속/examples.js

const animal = {
  type: "동물",
  breathe() {
    console.log(`${this.name}이(가) 숨을 쉰다`);
  },
};

const dog = {
  name: "멍멍이",
  bark() {
    console.log("왈왈!");
  },
};

// __proto__로 프로토타입 설정 (권장하지 않음 - 설명 목적)
dog.__proto__ = animal;

// 자신의 프로퍼티
console.log("dog.name:", dog.name);
console.log("dog.bark:", typeof dog.bark);

// 프로토타입에서 상속받은 프로퍼티
console.log("dog.type:", dog.type); // animal의 type
dog.breathe(); // animal의 메서드, this는 dog

// 탐색 경로 확인
console.log("dog에 name 있음:", dog.hasOwnProperty("name")); // true
console.log("dog에 type 있음:", dog.hasOwnProperty("type")); // false

// for..in vs Object.keys
console.log("for..in 결과:");
for (const key in dog) {
  console.log(" ", key, dog.hasOwnProperty(key) ? "(자신)" : "(상속)");
}
console.log("Object.keys:", Object.keys(dog)); // name, bark만

// 프로토타입 체인 끝
console.log("animal의 프로토타입:", Object.getPrototypeOf(animal) === Object.prototype); // true
console.log("Object.prototype의 프로토타입:", Object.getPrototypeOf(Object.prototype)); // null

// 쓰기는 자신에게만 적용
dog.type = "개";
console.log("dog.type (자신에 추가됨):", dog.type); // 개
console.log("animal.type (변하지 않음):", animal.type); // 동물
