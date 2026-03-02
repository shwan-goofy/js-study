// 44 내장 클래스 확장하기 - node lessons/44-내장-클래스-확장하기/examples.js

// 배열에 유틸리티 메서드 추가
class NumberArray extends Array {
  sum() {
    return this.reduce((acc, val) => acc + val, 0);
  }

  average() {
    return this.sum() / this.length;
  }

  max() {
    return Math.max(...this);
  }
}

const nums = new NumberArray(1, 2, 3, 4, 5);
console.log("sum:", nums.sum());         // 15
console.log("average:", nums.average()); // 3
console.log("max:", nums.max());         // 5

// filter 결과도 NumberArray
const evens = nums.filter(n => n % 2 === 0);
console.log("evens instanceof NumberArray:", evens instanceof NumberArray); // true
console.log("evens.sum():", evens.sum()); // 6

// Symbol.species로 filter/map 결과를 일반 Array로 반환
class NumberArray2 extends Array {
  static get [Symbol.species]() {
    return Array; // 파생 메서드 결과를 일반 Array로
  }

  sum() {
    return this.reduce((acc, val) => acc + val, 0);
  }
}

const nums2 = new NumberArray2(1, 2, 3, 4, 5);
const filtered = nums2.filter(n => n % 2 === 0);
console.log("filtered instanceof NumberArray2:", filtered instanceof NumberArray2); // false
console.log("filtered instanceof Array:", filtered instanceof Array);               // true

// 내장 Map 확장
class TypedMap extends Map {
  set(key, value) {
    if (typeof key !== "string") throw new TypeError("키는 문자열이어야 합니다");
    return super.set(key, value);
  }
}

const tmap = new TypedMap();
tmap.set("name", "Alice");
console.log("tmap.get('name'):", tmap.get("name"));
try {
  tmap.set(123, "숫자키"); // TypeError
} catch (e) {
  console.log("TypeError:", e.message);
}
