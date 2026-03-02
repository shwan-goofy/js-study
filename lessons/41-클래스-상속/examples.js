// 41 클래스 상속 - node lessons/41-클래스-상속/examples.js

class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name}이(가) 소리를 낸다`);
  }

  toString() {
    return `Animal(${this.name})`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // 부모 constructor 호출 - this 사용 전에 반드시 먼저 호출
    this.breed = breed;
  }

  // 메서드 오버라이딩
  speak() {
    console.log(`${this.name}이(가) 왈왈 짖는다`);
  }

  // super로 부모 메서드 활용
  toString() {
    return `Dog(${this.name}, ${this.breed}) extends ${super.toString()}`;
  }
}

class GoldenRetriever extends Dog {
  fetch() {
    console.log(`${this.name}이(가) 공을 물어온다`);
  }
}

const dog = new Dog("바둑이", "진돗개");
dog.speak();           // 오버라이드된 메서드
console.log(dog.toString());

const golden = new GoldenRetriever("골디", "골든리트리버");
golden.speak();        // Dog에서 상속
golden.fetch();        // 자신의 메서드

// 프로토타입 체인 확인
console.log("dog instanceof Dog:", dog instanceof Dog);     // true
console.log("dog instanceof Animal:", dog instanceof Animal); // true
console.log("Dog.prototype.__proto__ === Animal.prototype:", Dog.prototype.__proto__ === Animal.prototype); // true

// super() 없이 this 사용하면 ReferenceError
class Broken extends Animal {
  constructor(name) {
    // super(name) 누락
    try {
      this.name = name; // ReferenceError 발생
    } catch (e) {
      console.log("super() 없이 this 접근:", e.constructor.name);
    }
    super(name); // 뒤늦게 호출 (이미 에러 발생)
  }
}
new Broken("테스트");
