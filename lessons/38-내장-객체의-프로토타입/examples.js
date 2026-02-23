// 38 내장 객체의 프로토타입 - node lessons/38-내장-객체의-프로토타입/examples.js

// 배열의 프로토타입 체인
const arr = [1, 2, 3];
console.log("arr.__proto__ === Array.prototype:", arr.__proto__ === Array.prototype); // true
console.log("Array.prototype.__proto__ === Object.prototype:", Array.prototype.__proto__ === Object.prototype); // true
console.log("Object.prototype.__proto__:", Object.getPrototypeOf(Object.prototype)); // null

// 함수의 프로토타입 체인
function fn() {}
console.log("fn.__proto__ === Function.prototype:", fn.__proto__ === Function.prototype); // true

// 문자열 래퍼와 프로토타입
const str = "hello";
console.log("'hello'.toUpperCase():", str.toUpperCase()); // String.prototype에서 온 메서드

// 모든 객체에 공통 메서드가 있는 이유: Object.prototype
console.log("arr.hasOwnProperty:", typeof arr.hasOwnProperty); // function (Object.prototype에서 상속)
console.log("toString 출처:", arr.toString === Array.prototype.toString); // true (Array.prototype이 오버라이드)

// 메서드 빌려쓰기: 유사 배열 객체에 배열 메서드 적용
const arrayLike = { 0: "a", 1: "b", 2: "c", length: 3 };
Array.prototype.push.call(arrayLike, "d");
console.log("push 후 arrayLike:", arrayLike);
const sliced = Array.prototype.slice.call(arrayLike, 0, 2);
console.log("slice 결과:", sliced); // ['a', 'b']

// 내장 프로토타입 수정은 위험 (예시용, 실제로는 하지 말 것)
// String.prototype.repeat은 이미 내장되어 있지만, 없다면 이런 식으로 폴리필 추가 가능
if (!String.prototype.shout) {
  String.prototype.shout = function () {
    return this.toUpperCase() + "!!!";
  };
}
console.log("shout:", "hello".shout()); // HELLO!!!
