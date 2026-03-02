// 37 함수의 prototype 프로퍼티 - node lessons/37-함수의-prototype-프로퍼티/examples.js

function User(name) {
  this.name = name;
}

// prototype에 메서드 추가 - 모든 인스턴스가 공유
User.prototype.greet = function () {
  console.log(`안녕하세요, 저는 ${this.name}입니다.`);
};

const alice = new User("Alice");
const bob = new User("Bob");

alice.greet(); // 안녕하세요, 저는 Alice입니다.
bob.greet();   // 안녕하세요, 저는 Bob입니다.

// 메서드를 공유하므로 동일한 함수 객체
console.log("메서드 공유:", alice.greet === bob.greet); // true

// constructor 확인
console.log("alice의 constructor:", alice.constructor === User); // true
console.log("기본 prototype.constructor:", User.prototype.constructor === User); // true

// new 없이 constructor로 같은 클래스 인스턴스 생성
const charlie = new alice.constructor("Charlie");
charlie.greet();

// prototype을 통째로 교체하면 constructor가 사라짐
function Animal(name) {
  this.name = name;
}
Animal.prototype = {
  // constructor: Animal, // 이것을 빠뜨리면 문제 발생
  speak() {
    console.log(`${this.name}이(가) 소리를 낸다`);
  },
};

const cat = new Animal("고양이");
cat.speak();
console.log("cat.constructor === Animal:", cat.constructor === Animal); // false!
console.log("cat.constructor:", cat.constructor); // Object (Object.prototype의 constructor)

// 해결: constructor를 명시적으로 복원
Animal.prototype.constructor = Animal;
console.log("복원 후 cat.constructor === Animal:", cat.constructor === Animal); // true
