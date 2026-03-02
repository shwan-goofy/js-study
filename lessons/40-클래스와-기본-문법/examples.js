// 40 클래스와 기본 문법 - node lessons/40-클래스와-기본-문법/examples.js

class User {
  // 클래스 필드 (constructor 없이 인스턴스 프로퍼티 선언)
  role = "user";

  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // 메서드 (User.prototype에 추가됨)
  greet() {
    console.log(`안녕하세요, 저는 ${this.name}(${this.age}세)입니다.`);
  }

  // getter
  get info() {
    return `${this.name} / ${this.role}`;
  }

  // setter
  set info(value) {
    [this.name] = value.split(" / ");
  }
}

const alice = new User("Alice", 30);
alice.greet();
console.log("alice.role:", alice.role);
console.log("alice.info:", alice.info);
alice.info = "Bob / admin";
console.log("변경 후 alice.name:", alice.name);

// 클래스는 내부적으로 함수
console.log("typeof User:", typeof User); // function
console.log("메서드는 prototype에:", typeof User.prototype.greet); // function
console.log("메서드 enumerable:", Object.getOwnPropertyDescriptor(User.prototype, "greet").enumerable); // false

// 클래스 표현식
const Animal = class {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name}이(가) 소리를 낸다`);
  }
};

const cat = new Animal("고양이");
cat.speak();

// new 없이 호출하면 TypeError
try {
  User("Error");
} catch (e) {
  console.log("new 없이 호출:", e.message);
}
