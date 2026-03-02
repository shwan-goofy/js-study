// 45 instanceof로 클래스 확인하기 - node lessons/45-instanceof로-클래스-확인하기/examples.js

class Animal {}
class Dog extends Animal {}
class Cat extends Animal {}

const dog = new Dog();
const cat = new Cat();

// instanceof: 프로토타입 체인 탐색
console.log("dog instanceof Dog:", dog instanceof Dog);       // true
console.log("dog instanceof Animal:", dog instanceof Animal); // true (상속)
console.log("dog instanceof Cat:", dog instanceof Cat);       // false
console.log("dog instanceof Object:", dog instanceof Object); // true (모든 객체)

// 내장 타입 확인
const arr = [1, 2, 3];
console.log("arr instanceof Array:", arr instanceof Array);   // true
console.log("arr instanceof Object:", arr instanceof Object); // true

// typeof vs instanceof
console.log("typeof null:", typeof null);                   // object (JS 역사적 버그)
console.log("null instanceof Object:", null instanceof Object); // false

// Object.prototype.toString으로 정확한 타입 문자열
const toString = Object.prototype.toString;
console.log(toString.call([]));         // [object Array]
console.log(toString.call({}));         // [object Object]
console.log(toString.call(null));       // [object Null]
console.log(toString.call(undefined));  // [object Undefined]
console.log(toString.call(42));         // [object Number]
console.log(toString.call("str"));      // [object String]
console.log(toString.call(new Map()));  // [object Map]

// Symbol.hasInstance로 instanceof 동작 커스터마이징
class EvenNumber {
  static [Symbol.hasInstance](instance) {
    return typeof instance === "number" && instance % 2 === 0;
  }
}

console.log("2 instanceof EvenNumber:", 2 instanceof EvenNumber);   // true
console.log("3 instanceof EvenNumber:", 3 instanceof EvenNumber);   // false
console.log("4 instanceof EvenNumber:", 4 instanceof EvenNumber);   // true
