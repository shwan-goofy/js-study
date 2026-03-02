// 35 프로퍼티 getter와 setter - node lessons/35-프로퍼티-getter와-setter/examples.js

// getter: 파생 값 자동 계산
const user = {
  firstName: "길동",
  lastName: "홍",
  get fullName() {
    return `${this.lastName} ${this.firstName}`;
  },
};
console.log("fullName:", user.fullName); // 홍 길동
// user.fullName = "변경"; // setter 없으면 무시됨 (strict mode에서 TypeError)

// getter + setter: 유효성 검사
const person = {
  _age: 0,
  get age() {
    return this._age;
  },
  set age(value) {
    if (value < 0 || value > 150) {
      console.log("유효하지 않은 나이:", value);
      return;
    }
    this._age = value;
  },
};
person.age = 25;
console.log("person.age:", person.age); // 25
person.age = -5; // 유효하지 않은 나이: -5
console.log("person.age:", person.age); // 여전히 25

// Object.defineProperty로 접근자 프로퍼티 추가
const circle = { radius: 5 };
Object.defineProperty(circle, "area", {
  get() {
    return Math.PI * this.radius ** 2;
  },
  enumerable: true,
  configurable: true,
});
console.log("circle.area:", circle.area.toFixed(2)); // 78.54
circle.radius = 10;
console.log("radius 변경 후 area:", circle.area.toFixed(2)); // 314.16

// 접근자 프로퍼티의 설명자 확인
const desc = Object.getOwnPropertyDescriptor(person, "age");
console.log("age 설명자 get:", typeof desc.get);   // function
console.log("age 설명자 set:", typeof desc.set);   // function
console.log("age에 value 있음:", "value" in desc); // false
